#!/usr/bin/env bash
# Stop hook: if JavaScript or HTML changed on this branch, or any file was
# deleted or renamed (which can break links), run the same
# checks CI runs: syntax check and every tests/*.test.js, which includes the
# internal link check. On failure, the output
# goes to stderr and the hook exits 2 so the agent keeps working and fixes it.
set -u

input="$(cat)"
command -v node >/dev/null 2>&1 || exit 0

# Do not loop: if this stop was already caused by this hook, let it end.
active="$(printf '%s' "$input" | node -e '
  let s = "";
  process.stdin.on("data", d => s += d).on("end", () => {
    try { process.stdout.write(String(JSON.parse(s).stop_hook_active === true)); } catch (e) { process.stdout.write("false"); }
  });
')"
[ "$active" = "true" ] && exit 0

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
git rev-parse --verify -q HEAD >/dev/null 2>&1 || exit 0

# Compare against where this branch left main, so committed work counts too.
# git diff <base> covers commits since the base plus uncommitted edits.
base="$(git merge-base HEAD origin/main 2>/dev/null || echo HEAD)"
changes="$( { git diff --name-status "$base"; git ls-files --others --exclude-standard | sed 's/^/A\t/'; } )"
[ -n "$changes" ] || exit 0

relevant="$(printf '%s\n' "$changes" | awk -F'\t' '
  $1 ~ /^[DR]/ { print; next }
  $NF ~ /\.(js|html)$/ && $NF !~ /^vendor\// { print }
')"
[ -n "$relevant" ] || exit 0

failed=0
report=""

for f in js/*.js js/tools/*.js tests/*.js; do
  if ! out="$(node --check "$f" 2>&1)"; then
    failed=1
    report+="Syntax error in $f:"$'\n'"$out"$'\n'
  fi
done

for f in tests/*.test.js; do
  if ! out="$(node "$f" 2>&1)"; then
    failed=1
    detail="$(printf '%s\n' "$out" | grep -A2 -E '^FAIL|Error' | head -40)"
    [ -n "$detail" ] || detail="$(printf '%s\n' "$out" | tail -20)"
    report+="Test failure in $f:"$'\n'"$detail"$'\n'
  fi
done

if [ "$failed" -ne 0 ]; then
  echo "Checks failed for changed files. Fix these before finishing:" >&2
  printf '%s' "$report" >&2
  exit 2
fi
exit 0
