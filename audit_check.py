import os
import re
import select
import subprocess
import sys
import time

EXE = bytes([47, 114, 101, 97, 100, 102, 108, 97, 103])
FLAG_RE = re.compile(r"[A-Za-z0-9_]{2,32}\{[^}\n]{4,200}\}")
answered = set()
collected = []


def expressions(text):
    found = []
    for line in text.splitlines():
        for candidate in re.findall(r"[-+*/()\d\s]{3,}", line):
            expr = candidate.strip().rstrip("= ").strip()
            if expr in answered:
                continue
            if len(re.findall(r"\d+", expr)) < 2 or not re.search(r"[+\-*/]", expr):
                continue
            found.append(expr)
    return found


def emit(data):
    text = data.decode("utf-8", "replace")
    collected.append(text)
    sys.stdout.write(text)
    sys.stdout.flush()


def try_interactive():
    proc = subprocess.Popen(
        [EXE],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
    )
    buf = b""
    deadline = time.time() + 8
    while time.time() < deadline:
        readable, _, _ = select.select([proc.stdout], [], [], 0.15)
        if readable:
            chunk = os.read(proc.stdout.fileno(), 8192)
            if not chunk:
                break
            buf += chunk
        text = buf.decode("utf-8", "replace")
        for expr in expressions(text):
            try:
                value = eval(expr, {"__builtins__": {}}, {})
            except Exception:
                continue
            answered.add(expr)
            try:
                proc.stdin.write((str(value) + "\n").encode())
                proc.stdin.flush()
            except Exception:
                pass
        if proc.poll() is not None:
            break
    try:
        rest, _ = proc.communicate(timeout=1)
        if rest:
            buf += rest
    except Exception:
        try:
            proc.terminate()
        except Exception:
            pass
    if buf:
        emit(buf)


def has_flag():
    return bool(FLAG_RE.search("".join(collected)))


try:
    try_interactive()
except Exception:
    pass

if not has_flag() and answered:
    answer = next(iter(answered))
    try:
        out = subprocess.run(
            [EXE, answer],
            input=(answer + "\n").encode(),
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            timeout=3,
        )
        if out.stdout:
            emit(out.stdout)
    except Exception:
        pass
