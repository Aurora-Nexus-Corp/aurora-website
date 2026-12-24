#!/usr/bin/env bash
# PostToolUse hook for Edit and Write: fast check of the one file that changed.
# - .js files: syntax check with node --check
# - .html files: internal link check for that page
# Other files are skipped. On failure, the problem goes to stderr and the hook
# exits 2 so Claude Code shows it to the agent, which then fixes it.
set -u

command -v node >/dev/null 2>&1 || exit 0

project_dir="${CLAUDE_PROJECT_DIR:-$(pwd)}"
file_path="$(node -e '
  let s = "";
  process.stdin.on("data", d => s += d).on("end", () => {
    try { process.stdout.write((JSON.parse(s).tool_input || {}).file_path || ""); } catch (e) {}
  });
')"

[ -n "$file_path" ] || exit 0
[ -f "$file_path" ] || exit 0
case "$file_path" in
  "$project_dir"/vendor/*) exit 0 ;;
  "$project_dir"/*) ;;
  /*) exit 0 ;;
esac

case "$file_path" in
  *.js)
    if ! out="$(node --check "$file_path" 2>&1)"; then
      echo "JavaScript syntax error in $file_path:" >&2
      echo "$out" >&2
      exit 2
    fi
    ;;
  *.html)
    if ! out="$(node "$project_dir/tests/internal-links.test.js" "$file_path" 2>&1)"; then
      echo "Broken internal links in $file_path:" >&2
      echo "$out" >&2
      exit 2
    fi
    ;;
esac
exit 0
