#!/usr/bin/env python3
"""Gera data/products/index.js a partir dos arquivos existentes em data/products/.

Uso (na raiz do projeto):
    python3 scripts/generate-manifest.py
"""
import json
from pathlib import Path

PRODUCTS_DIR = Path(__file__).resolve().parent.parent / "data" / "products"
MANIFEST = PRODUCTS_DIR / "index.js"


def main():
    ids = sorted(p.stem for p in PRODUCTS_DIR.glob("*.js") if p.name != MANIFEST.name)
    items = "".join(f"  {json.dumps(i)},\n" for i in ids)
    MANIFEST.write_text(
        "/**\n"
        " * ARQUIVO GERADO AUTOMATICAMENTE por scripts/generate-manifest.py.\n"
        " * Não edite manualmente: rode o script após adicionar ou remover produtos.\n"
        " */\n"
        f"window.PRODUCT_FILES = [\n{items}];\n",
        encoding="utf-8",
    )
    print(f"{len(ids)} produto(s) listado(s) em {MANIFEST}")


if __name__ == "__main__":
    main()
