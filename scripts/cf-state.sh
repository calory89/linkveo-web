#!/usr/bin/env bash
# Foto del Worker linkveo en Cloudflare: bindings (sin valores de secretos), crons, dominios y versión activa.
# Uso: CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... scripts/cf-state.sh > estado.json
set -euo pipefail
A="$CLOUDFLARE_ACCOUNT_ID"; H="Authorization: Bearer $CLOUDFLARE_API_TOKEN"; B="https://api.cloudflare.com/client/v4/accounts/$A/workers"
set_=$(curl -sf -H "$H" "$B/scripts/linkveo/settings")
sch=$(curl -sf -H "$H" "$B/scripts/linkveo/schedules")
dep=$(curl -sf -H "$H" "$B/scripts/linkveo/deployments")
python3 - "$set_" "$sch" "$dep" <<'PY'
import json, sys
s, c, d = (json.loads(x) for x in sys.argv[1:4])
b = sorted([{"type": x["type"], "name": x["name"], **({"text": x.get("text")} if x["type"] == "plain_text" else {}), **({"id": x.get("id")} if x["type"] == "d1" else {}), **({"bucket": x.get("bucket_name")} if x["type"] == "r2_bucket" else {})} for x in s["result"]["bindings"]], key=lambda x: x["name"])
dp = (d.get("result") or {}).get("deployments") or [{}]
print(json.dumps({"bindings": b, "crons": sorted(x["cron"] for x in c["result"]["schedules"]), "compat": s["result"].get("compatibility_date"), "version": [v["version_id"] for v in dp[0].get("versions", [])]}, indent=1))
PY
