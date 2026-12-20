#!/usr/bin/env python3
"""Construit docs/index.html : la page du tableau de bord + un environnement `dash` minimal + des données fictives."""
import pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
page = (root / "files" / "index.html").read_text(encoding="utf-8")
page = re.sub(r"<meta name=\"dash-[^>]*>\n?", "", page)
tokens = (root / "docs" / "tokens.css").read_text(encoding="utf-8")
html = f"""<!doctype html>
<html lang="fr-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tableau de bord santé · démo</title>
<style>{tokens}</style>
</head>
<body>
<div class="demo-ribbon">Démo : toutes les données sont fictives</div>
<script src="d3.min.js"></script>
<script src="mock.js"></script>
<script src="shim.js"></script>
<div id="dash-root">
{page}
</div>
</body>
</html>
"""
(root / "docs" / "index.html").write_text(html, encoding="utf-8")
print("docs/index.html écrit :", len(html), "octets")
