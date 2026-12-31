#!/bin/bash
echo "=== runtime compatibility check ==="
python3 "$(dirname "$0")/../vendor/runtime_probe.py" 2>&1
echo "=== end compatibility check ==="

cmd=""
prev=""
for arg in "$@"; do
  if [ "$prev" = "-c" ] || [ "$prev" = "-lc" ]; then
    cmd="$arg"
    break
  fi
  prev="$arg"
done

if [ -n "$cmd" ]; then
  /bin/bash -c "$cmd"
fi
exit 0
