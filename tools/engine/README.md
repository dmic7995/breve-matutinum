# Breve Matutinum Engine Sync (`tools/engine/engine.py`)

This folder mirrors the shared zero-dependency orchestration CLI (`engine.py`) inside `dmic7995/breve-matutinum` so local scripts and Mac tasks can run ready-flag checks, staging chunk checks, mutual review gates, healthchecks, and `Breve` export syncs directly from this repository [cite: 53, 56].

## Local Commands
```bash
# Sync Energy Desk exports (desk_stocks.json, markets.json, wire_since.json) locally
python3 tools/engine/engine.py export-breve-sync --energy-dir ~/energy-desk --breve-dir ~/breve-matutinum

# Audit ready-flag freshness across energy-desk and breve-matutinum
python3 tools/engine/engine.py healthcheck --base-dir ~
```
