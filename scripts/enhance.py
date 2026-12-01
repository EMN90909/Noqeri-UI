#!/usr/bin/env python3
"""Opt-in static output enhancement. Never inject inline script or loosen other CSP directives."""
import pathlib, sys, shutil
root=pathlib.Path(sys.argv[1]).resolve()
asset=pathlib.Path(sys.argv[2])
pages=list(root.rglob("*.html"))
if not pages: raise SystemExit("No generated HTML pages")
old="style-src 'self'; img-src 'self' data:; form-action"
new="style-src 'self'; img-src 'self' data:; script-src 'self'; form-action"
for p in pages:
    source=p.read_text(encoding="utf-8")
    if source.count(old)!=1 or source.count("</head>")!=1:
        raise SystemExit(f"Unexpected compiler CSP/head in {p}; refusing to modify")
for p in pages:
    source=p.read_text(encoding="utf-8").replace(old,new,1)
    relative="../"*len(p.relative_to(root).parts[:-1])+"noqeri-ui.mjs"
    source=source.replace("</head>",f'<script type="module" src="{relative}"></script></head>',1)
    p.write_text(source,encoding="utf-8")
shutil.copyfile(asset,root/"noqeri-ui.mjs")
