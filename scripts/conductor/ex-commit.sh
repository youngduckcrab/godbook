#!/bin/bash
# usage: ex-commit.sh <course> "<msg>" NN...
cd /home/user/godbook; : "${S:?스크래치패드 경로}"; C=$1; M=$2; shift 2
fs=""; for u in "$@"; do fs="$fs $(ls content/exercises/$C/$u-*.md)"; done
sed -i 's/^status: unreviewed$/status: reviewed/' $fs; git add $fs; git diff --cached --shortstat; grep -c '^:::exercise' $fs
git diff --cached > $S/staged.patch; rm -rf $S/wt-chk; git worktree add -q --detach $S/wt-chk HEAD; (cd $S/wt-chk && ln -s /home/user/godbook/node_modules node_modules && git apply $S/staged.patch; node scripts/check.mjs 2>&1 | tail -3) > $S/chk.log; git worktree remove --force $S/wt-chk; cat $S/chk.log
grep -q '검사 통과' $S/chk.log || { echo FAIL; exit 1; }
git commit -q -m "$M

$(cat $S/trailer.txt)" || { echo "커밋 실패"; exit 1; }
git push -q -u origin HEAD || { echo "푸시 실패(커밋은 되었다)"; exit 1; }
git log --oneline -1
