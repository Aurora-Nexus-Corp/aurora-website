#!/usr/bin/env bash
# Stop hook: if JavaScript or HTML changed since the last commit, run the same
# checks CI runs (syntax check, tests, internal links). On failure, the output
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

changed="$( { git diff --name-only HEAD; git ls-files --others --exclude-standard; } | grep -E '\.(js|html)$' | grep -v '^vendor/' )"
[ -n "$changed" ] || exit 0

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

if ! out="$(node tests/internal-links.test.js 2>&1)"; then
  failed=1
  report+="Broken internal links:"$'\n'"$(printf '%s\n' "$out" | grep '^FAIL' | head -40)"$'\n'
fi

if [ "$failed" -ne 0 ]; then
  echo "Checks failed for changed files. Fix these before finishing:" >&2
  printf '%s' "$report" >&2
  exit 2
fi
exit 0
