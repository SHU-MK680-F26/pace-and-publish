#!/usr/bin/env python3
"""Pace & Publish data status: what data/generated/ holds for each series.

Used by the /update-site skill (.claude/skills/update-site/SKILL.md) before and after a refresh.

  python3 scripts/data_status.py                      table of counts per series
  python3 scripts/data_status.py --json > before.json  the same counts as JSON
  python3 scripts/data_status.py --compare before.json table with changes since before.json,
                                                       plus warnings for drops worth a look
  python3 scripts/data_status.py --compare before.json formula-e motogp
                                                       the same, for a run that refreshed only those
                                                       (others aren't flagged as "not refreshed")

Python 3 standard library only. Reads files; changes nothing.
"""
import datetime
import importlib.util
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_spec = importlib.util.spec_from_file_location("refresh", os.path.join(ROOT, "scripts", "refresh.py"))
refresh = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(refresh)


def _last_day(w):
    """Latest date a weekend gives: endDate, startDate, or its sessions' start times or dates."""
    days = [w.get("endDate"), w.get("startDate")]
    days += [x.get("start") or x.get("date") for x in (w.get("sessions") or [])]
    return max((d[:10] for d in days if d), default="")


FIELDS = ("weekends", "upcoming", "results", "lineups", "headlines", "uncaptioned")


def status():
    old, _ = refresh._load_old()
    today = datetime.date.today().isoformat()
    out = {}
    for sid, s in old.items():
        weekends = s.get("weekends") or []
        news = s.get("news") or []
        out[sid] = {
            "season": s.get("season"),
            "fetchedAt": s.get("fetchedAt"),
            "weekends": len(weekends),
            "upcoming": sum(1 for w in weekends if _last_day(w) >= today),
            "results": sum(1 for w in weekends for x in (w.get("sessions") or []) if x.get("results")),
            "lineups": len(s.get("lineups") or []),
            "headlines": len(news),
            "uncaptioned": sum(1 for n in news if not n.get("caption") or not n.get("summary")),
        }
    return out


def table(now, before=None):
    print("%-11s %-8s %-17s %s" % ("series", "season", "fetched", "  ".join("%-11s" % f for f in FIELDS)))
    for sid, s in now.items():
        b = (before or {}).get(sid)
        cells = []
        for f in FIELDS:
            cell = str(s[f])
            if b is not None and b.get(f) != s[f]:
                cell += " (%+d)" % (s[f] - (b.get(f) or 0))
            cells.append("%-11s" % cell)
        fetched = (s.get("fetchedAt") or "-")[:16].replace("T", " ")
        print("%-11s %-8s %-17s %s" % (sid, s.get("season") or "-", fetched, "  ".join(cells)))


def warnings(now, before, only=None):
    found = []
    for sid, s in now.items():
        b = before.get(sid)
        if not b:
            found.append("%s: new in data/generated/ (no earlier counts)." % sid)
            continue
        if b.get("fetchedAt") == s.get("fetchedAt") and (not only or sid in only):
            found.append("%s: not refreshed this run (fetchedAt unchanged)." % sid)
        if b.get("weekends") and s["weekends"] < b["weekends"] / 2:
            found.append("%s: weekends fell from %d to %d. Check the official calendar." % (sid, b["weekends"], s["weekends"]))
        if b.get("lineups") and not s["lineups"]:
            found.append("%s: line-up went from %d entries to none." % (sid, b["lineups"]))
        if b.get("season") and s.get("season") and b["season"] != s["season"]:
            found.append("%s: season changed from %s to %s." % (sid, b["season"], s["season"]))
    for sid in before:
        if sid not in now:
            found.append("%s: no longer in data/generated/." % sid)
    return found


def main():
    args = sys.argv[1:]
    now = status()
    if "--json" in args:
        print(json.dumps(now, indent=1))
        return 0
    before = None
    if "--compare" in args:
        i = args.index("--compare")
        if i + 1 >= len(args):
            sys.exit("--compare needs a file written earlier with --json.")
        with open(args[i + 1], encoding="utf-8") as f:
            before = json.load(f)
        del args[i:i + 2]
    table(now, before)
    if before is not None:
        found = warnings(now, before, set(a for a in args if not a.startswith("--")))
        print("\nWarnings:" if found else "\nNo warnings.")
        for w in found:
            print("  - " + w)
    return 0


if __name__ == "__main__":
    sys.exit(main())
