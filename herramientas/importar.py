#!/usr/bin/env python3
"""Pasa lecciones exportadas de la base de datos de la web a archivos del repositorio.

Uso: python3 -I herramientas/importar.py pt exportado.txt [otro.txt ...]

Cada archivo exportado lleva un documento JSON por línea ({"id", "data", ...}).
Escribe solo las lecciones que faltan en lecciones/<idioma>/ y rehace indice.json.
No sobrescribe ni borra nada.
"""
import json, pathlib, sys

CAMPOS = ("n", "grupo", "titulo", "tema", "tipo", "semana", "vuelta", "md", "quiz")

def main():
    if len(sys.argv) < 3 or sys.argv[1] not in ("pt", "zh"):
        sys.exit(__doc__)
    idioma, nuevas = sys.argv[1], []
    carpeta = pathlib.Path(__file__).resolve().parent.parent / "lecciones" / idioma
    for archivo in sys.argv[2:]:
        for linea in pathlib.Path(archivo).read_text(encoding="utf-8").splitlines():
            if not linea.startswith("{"):
                continue
            d = json.loads(linea).get("data")
            if not d or not isinstance(d.get("n"), int) or not d.get("md") or not d.get("titulo"):
                continue
            destino = carpeta / f"{d['n']:04d}.json"
            if not destino.exists():
                limpia = {c: d[c] for c in CAMPOS if d.get(c) is not None}
                destino.write_text(json.dumps(limpia, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
                nuevas.append(d["n"])
    indice = [json.loads(p.read_text(encoding="utf-8")) for p in sorted(carpeta.glob("[0-9]*.json"))]
    numeros = [x["n"] for x in indice]
    if numeros != list(range(1, len(numeros) + 1)):
        sys.exit(f"Hay huecos en la numeración de {idioma}: {numeros}")
    indice = [{c: v for c, v in x.items() if c not in ("md", "quiz")} for x in indice]
    (carpeta / "indice.json").write_text(json.dumps(indice, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"{idioma}: {len(nuevas)} nuevas, {len(numeros)} en total")

main()
