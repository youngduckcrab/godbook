#!/bin/bash
# usage: notes-commit.sh <course> "<msg>" unit-prefix...
cd /home/user/godbook; : "${S:?스크래치패드 경로}"; C=$1; M=$2; shift 2
fs=""; for u in "$@"; do for i in $(python3 -c "import sys,yaml;print(*yaml.safe_load(open(sys.argv[1]).read()[4:].split('\n---\n')[0])['concepts'])" content/courses/$C/$u-*.md); do fs="$fs $(git ls-files "content/concepts/*/$i.md")"; done; done
bad=$(for f in $fs; do git diff -U0 "$f" | grep '^[-+]' | grep -v '^[-+][-+]' | grep -v '^[-+]    \(loc\|note\):' | grep -v '^+  - ref:\|^+    checked:'; done)
[ -n "$ALLOW" ] && bad=$(echo "$bad" | grep -v "$ALLOW")
[ -n "$bad" ] && { echo "NON-NOTE CHANGES:"; echo "$bad"; exit 1; }
[ -z "$fs" ] && { echo "항목을 찾지 못했다"; exit 1; }
git add $fs $EXTRA; git diff --cached --shortstat
git diff --cached > $S/staged.patch; rm -rf $S/wt-chk; git worktree add -q --detach $S/wt-chk HEAD; (cd $S/wt-chk && ln -s /home/user/godbook/node_modules node_modules && git apply $S/staged.patch; node scripts/check.mjs 2>&1 | tail -3) > $S/chk.log; git worktree remove --force $S/wt-chk; cat $S/chk.log
grep -q '검사 통과' $S/chk.log || { echo FAIL; exit 1; }
git commit -q -m "$M

$(cat $S/trailer.txt)" || { echo "커밋 실패"; exit 1; }
git push -q -u origin HEAD || { echo "푸시 실패(커밋은 되었다)"; exit 1; }
git log --oneline -1
