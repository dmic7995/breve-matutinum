#!/usr/bin/env python3
"""Is today's Mass vested in green? Read from the Ordo line (pre-1955 rubrics, Divino Afflatu, 1911).

Green belongs to the Sundays after Epiphany and after Pentecost and to the ferias of those two seasons,
when no feast takes the day. The office of the day is the Ordo's first column (`feast` in ordo.json):
  - a Sunday after Epiphany or Pentecost, kept or anticipated ("Dom. XVI post Pent.",
    "De Dominica III post Epiph. antic."), but not a Sunday within an octave;
  - a plain feria ("De ea", "Feria II", "De Feria") on a date inside the two green seasons: from 14 January
    (after the octave of the Epiphany) to the Saturday before Septuagesima, and from the Monday after
    Trinity Sunday to the Saturday before the First Sunday of Advent. Ferias within octaves, of Lent,
    Advent, Ember Days, Rogations and vigils are excluded.
A day whose first column names a saint or a feast is not green, whatever it commemorates. Returns
"green" or None; nothing else is guessed (white, red and violet are not inferred here).

    python3 tools/liturgical_color.py data/daily/YYYY-MM-DD/ordo.json [--write]
"""
from __future__ import annotations

import datetime as dt
import json
import re
import sys

SUNDAY_GREEN = re.compile(r"\b(Dom\.?|Dominica)\b.*\bpost\s+(Epiph|Pent)", re.I)
FERIA = re.compile(r"^\s*(De\s+(ea|Feria)|Feria)\b", re.I)   # "De ea" is how the Ordo prints a feria
NOT_GREEN = re.compile(r"infra\s+Oct|Octav|Quadrag|Advent|Ciner|Quat|Q\.T\.|Major|Rogation|Vigil|post\s+Oct|Paschæ|Pasch", re.I)


def easter(y: int) -> dt.date:
    """Gregorian computus (Anonymous / Meeus)."""
    a, b, c = y % 19, y // 100, y % 100
    d, e = b // 4, b % 4
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    month = (h + l - 7 * m + 114) // 31
    day = (h + l - 7 * m + 114) % 31 + 1
    return dt.date(y, month, day)


def advent_one(y: int) -> dt.date:
    christmas = dt.date(y, 12, 25)
    return christmas - dt.timedelta(days=(christmas.weekday() + 1) % 7 or 7) - dt.timedelta(weeks=3)


def green_season(d: dt.date) -> bool:
    e = easter(d.year)
    septuagesima, trinity = e - dt.timedelta(days=63), e + dt.timedelta(days=56)
    return (dt.date(d.year, 1, 14) <= d < septuagesima) or (trinity < d < advent_one(d.year))


def color(feast: str | None, day: dt.date) -> str | None:
    f = (feast or "").strip()
    if not f:
        return None
    if SUNDAY_GREEN.search(f) and not re.search(r"infra\s+Oct", f, re.I):
        return "green"
    if FERIA.search(f) and not NOT_GREEN.search(f) and green_season(day):
        return "green"
    return None


def main(argv: list[str]) -> int:
    if not argv:
        print(__doc__)
        return 2
    path = argv[0]
    o = json.load(open(path, encoding="utf-8"))
    c = color(o.get("feast"), dt.date.fromisoformat(o["date"]))
    print(f"{o['date']} {o.get('feast')!r}: {c or 'not green'}")
    if "--write" in argv:
        o["liturgical_color"] = c
        o["liturgical_color_note"] = ("green: a Sunday or feria after Epiphany or Pentecost, read from the Ordo's first "
                                      "column by tools/liturgical_color.py" if c else
                                      "not green by the Ordo's first column (other colours are not inferred)")
        json.dump(o, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
