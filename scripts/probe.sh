#!/usr/bin/env bash
set +e
echo "=== PROBE START ==="
id
pwd
uname -a
echo "--- root dir ---"
ls -la / | head -100
echo "--- permissions ---"
ls -l /flag /readflag 2>&1
file /readflag 2>&1
echo "--- /readflag with /dev/null stdin ---"
timeout 3 /readflag </dev/null 2>&1 | cat -v
echo
echo "readflag_eof_exit=$?"
echo "--- /readflag with 0 answer ---"
printf '0\n' | timeout 3 /readflag 2>&1 | cat -v
echo
echo "readflag_zero_exit=$?"
echo "--- /readflag with 42 answer ---"
printf '42\n' | timeout 3 /readflag 2>&1 | cat -v
echo
echo "readflag_42_exit=$?"
echo "=== PROBE END ==="
