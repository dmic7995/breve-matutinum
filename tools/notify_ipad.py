#!/usr/bin/env python3
"""Send a push notification to iPad via ntfy.sh (zero secrets in git).

Reads the private ntfy topic from:
  1. $NTFY_TOPIC environment variable (used by GitHub Actions secrets)
  2. ~/.breve-matutinum/ntfy_topic (used by local Mac launchd runs)
"""
import argparse
import os
import ssl
import sys
import urllib.request
from pathlib import Path

TOPIC_FILE = Path.home() / ".breve-matutinum" / "ntfy_topic"
NTFY_BASE = os.environ.get("NTFY_SERVER", "https://ntfy.sh").rstrip("/")


def _ssl_context() -> ssl.SSLContext:
    """Use certifi or macOS system CA bundle so python.org 3.14 verifies TLS."""
    try:
        import certifi  # type: ignore
        return ssl.create_default_context(cafile=certifi.where())
    except Exception:
        pass
    for ca in ("/etc/ssl/cert.pem", "/etc/ssl/certs/ca-certificates.crt"):
        if Path(ca).exists():
            return ssl.create_default_context(cafile=ca)
    return ssl.create_default_context()


def load_topic() -> str:
    env_topic = os.environ.get("NTFY_TOPIC", "").strip()
    if env_topic:
        return env_topic
    if TOPIC_FILE.exists():
        return TOPIC_FILE.read_text(encoding="utf-8").strip()
    return ""


def send(title: str, message: str, url: str = "", pdf_url: str = "", priority: str = "default", tags: str = "newspaper") -> int:
    topic = load_topic()
    if not topic:
        print("notify_ipad: no NTFY_TOPIC env var or ~/.breve-matutinum/ntfy_topic found; skipping.", file=sys.stderr)
        return 0

    headers = {
        "Title": title,
        "Priority": priority,
        "Tags": tags,
    }
    if url:
        headers["Click"] = url
    actions = []
    if url:
        actions.append(f"view, Read Web, {url}")
    if pdf_url:
        actions.append(f"view, Open PDF, {pdf_url}")
    if actions:
        headers["Actions"] = "; ".join(actions)

    req = urllib.request.Request(
        f"{NTFY_BASE}/{topic}",
        data=message.encode("utf-8"),
        headers=headers,
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15, context=_ssl_context()) as resp:
        print(f"notify_ipad: sent ({resp.status}) -> {title}")
    return 0


def main() -> int:
    p = argparse.ArgumentParser()
    p.add_argument("--title", required=True)
    p.add_argument("--message", required=True)
    p.add_argument("--url", default="https://dmic7995.github.io/breve-matutinum/")
    p.add_argument("--pdf-url", default="")
    p.add_argument("--priority", default="default", choices=["min", "low", "default", "high", "urgent"])
    p.add_argument("--tags", default="newspaper")
    args = p.parse_args()
    try:
        return send(args.title, args.message, args.url, args.pdf_url, args.priority, args.tags)
    except Exception as exc:
        print(f"notify_ipad: failed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
