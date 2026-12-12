#!/bin/sh
# Local test: run main.ts and verify /output/entry.txt passes the gate.
set -eu
node main.ts
MAX=160
python3 -c "import pathlib,sys; p=pathlib.Path('/output/entry.txt'); t=p.read_text(encoding='utf-8'); print('chars:', len(t)); print('content:', t); m=int(sys.argv[1]); assert 1 <= len(t) <= m, 'length out of gate range'; print('GATE PASS')" $MAX
