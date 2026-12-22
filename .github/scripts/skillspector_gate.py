"""Fail unless every SkillSpector report is SAFE with no HIGH/CRITICAL issue."""
import json
import sys

failed = False
for path in sys.argv[1:]:
    with open(path, encoding="utf-8") as f:
        report = json.load(f)
    risk = report["risk_assessment"]
    issues = report.get("issues", [])
    print(f"{path}: score={risk['score']} severity={risk['severity']} "
          f"recommendation={risk['recommendation']} issues={len(issues)}")
    for issue in issues:
        loc = issue.get("location") or {}
        print(f"  {issue.get('severity')} {issue.get('id')} "
              f"{loc.get('file')}:{loc.get('start_line')} {issue.get('finding')}")
    blocking = [i for i in issues if i.get("severity") in ("HIGH", "CRITICAL")]
    if (risk["recommendation"] != "SAFE" or blocking
            or not report.get("execution_successful", True)):
        failed = True

sys.exit(1 if failed else 0)
