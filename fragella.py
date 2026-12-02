#!/usr/bin/env python3
"""
CLI para consultar la API de Fragella (https://api.fragella.com/docs).

Solo usa la librería estándar de Python (no requiere pip install).
La clave se toma de la variable de entorno FRAGELLA_API_KEY o, si no existe,
de .env.development.local o .env en la raíz del proyecto.

Ejemplos:
  python fragella.py search "Dior Sauvage"
  python fragella.py search "Sauvage" --brand Dior --gender men --limit 5
  python fragella.py show "Dior Sauvage Eau de Parfum"        # ficha completa
  python fragella.py id Christian-Dior-Dior-Sauvage-Edp       # ficha por id exacto
  python fragella.py similar "Creed Aventus"
  python fragella.py brand Chanel
  python fragella.py notes vanilla
  python fragella.py accords wood
  python fragella.py match --accords woody:100,citrus:80 --top bergamot
  python fragella.py search "Le Male" --json > le-male.json    # respuesta cruda
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

BASE_URL = 'https://api.fragella.com/api/v1'
ROOT = Path(__file__).resolve().parent
ENV_FILES = ['.env.development.local', '.env']
USER_AGENT = 'astaaroma-fragella-cli/1.0'


# ───────────────────────── configuración ─────────────────────────

def load_api_key() -> str:
    key = os.environ.get('FRAGELLA_API_KEY')
    if key:
        return key
    for name in ENV_FILES:
        path = ROOT / name
        if not path.is_file():
            continue
        for line in path.read_text(encoding='utf-8').splitlines():
            line = line.strip()
            if line.startswith('#') or '=' not in line:
                continue
            var, value = line.split('=', 1)
            if var.strip().removeprefix('export ').strip() == 'FRAGELLA_API_KEY':
                return value.strip().strip('"').strip("'")
    sys.exit(f'Falta FRAGELLA_API_KEY. Agrégala a {" o ".join(ENV_FILES)} o expórtala en la terminal.')


# ───────────────────────── cliente HTTP ─────────────────────────

def api_get(path: str, params: dict | None = None):
    """GET a la API. Ignora parámetros vacíos y devuelve el JSON decodificado."""
    query = urllib.parse.urlencode({k: v for k, v in (params or {}).items() if v not in (None, '')})
    url = f'{BASE_URL}{path}' + (f'?{query}' if query else '')
    # Cloudflare (error 1010) bloquea el User-Agent por defecto "Python-urllib/x.y";
    # identificamos el cliente con un nombre propio.
    request = urllib.request.Request(url, headers={
        'x-api-key': load_api_key(),
        'accept': 'application/json',
        'user-agent': USER_AGENT,
    })
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        body = error.read().decode('utf-8', 'replace')[:500]
        sys.exit(f'Fragella respondió HTTP {error.code} en {path}\n{body}')
    except urllib.error.URLError as error:
        sys.exit(f'No se pudo conectar con Fragella: {error.reason}')


def results_from(payload) -> list:
    """La API a veces devuelve una lista, a veces {data: [...]} o {similar_fragrances: [...]}."""
    if isinstance(payload, list):
        return payload
    if isinstance(payload, dict):
        for key in ('data', 'fragrances', 'similar_fragrances'):
            if isinstance(payload.get(key), list):
                return payload[key]
        return [payload]
    return []


# ───────────────────────── salida en terminal ─────────────────────────

def note_names(items) -> str:
    if not isinstance(items, list):
        return ''
    return ', '.join(n if isinstance(n, str) else str(n.get('name', '')) for n in items)


def print_summary(fragrances: list) -> None:
    """Una línea por perfume + acordes: lo justo para elegir el `name`/`oilType` del sync."""
    if not fragrances:
        print('Sin resultados.')
        return
    for i, f in enumerate(fragrances, 1):
        extra = f"  similitud {f['SimilarityScore']}" if 'SimilarityScore' in f else ''
        print(f"{i:>2}. {f.get('Name', '?')}")
        print(f"    id: {f.get('_id', '?')}")
        print(f"    {f.get('Brand', '')} · {f.get('Gender', '')} · {f.get('OilType', '')} · {f.get('Year', '')} · ★ {f.get('rating', '-')} · {f.get('Popularity', '-')}{extra}")
        accords = f.get('Main Accords') or []
        if accords:
            print(f"    acordes: {', '.join(accords[:6])}")
    print(f'\n{len(fragrances)} resultado(s).')


def print_detail(f: dict) -> None:
    """Ficha completa de un perfume, en el mismo orden que el modal de la página."""
    notes = f.get('Notes') or {}
    rows = [
        ('id', f.get('_id')),
        ('Nombre', f.get('Name')),
        ('Marca', f.get('Brand')),
        ('Género', f.get('Gender')),
        ('Concentración', f.get('OilType')),
        ('Año', f.get('Year')),
        ('Perfumistas', f.get('perfumers')),
        ('Acordes', ', '.join(f.get('Main Accords') or [])),
        ('Notas salida', note_names(notes.get('Top'))),
        ('Notas corazón', note_names(notes.get('Middle'))),
        ('Notas fondo', note_names(notes.get('Base'))),
        ('Notas generales', ', '.join(f.get('General Notes') or [])),
        ('Duración', f.get('Longevity')),
        ('Estela', f.get('Sillage')),
        ('Rating', f.get('rating')),
        ('Popularidad', f.get('Popularity')),
        ('Imagen', f.get('Image URL Transparent') or f.get('Image URL')),
    ]
    width = max(len(label) for label, _ in rows)
    for label, value in rows:
        if value not in (None, '', []):
            print(f'{label:<{width}}  {value}')


def output(payload, args, detail: bool = False) -> None:
    if args.json:
        print(json.dumps(payload, ensure_ascii=False, indent=2))
        return
    items = results_from(payload)
    if detail and items:
        print_detail(items[0])
    elif items and isinstance(items[0], dict) and 'Name' in items[0]:
        print_summary(items)
    else:  # notas / acordes: estructura simple, se imprime tal cual
        print(json.dumps(payload, ensure_ascii=False, indent=2))


# ───────────────────────── comandos ─────────────────────────

def cmd_search(args):
    payload = api_get('/fragrances', {
        'search': args.query, 'limit': args.limit, 'brand': args.brand,
        'gender': args.gender, 'notes': args.notes, 'page': args.page,
    })
    output(payload, args)


def cmd_show(args):
    payload = api_get('/fragrances', {'search': args.query, 'limit': 1})
    output(payload if args.json else results_from(payload)[:1], args, detail=True)


def cmd_id(args):
    # Endpoint no documentado, pero responde: GET /fragrances/{_id}
    output(api_get(f'/fragrances/{urllib.parse.quote(args.id, safe="")}'), args, detail=True)


def cmd_similar(args):
    output(api_get('/fragrances/similar', {'name': args.name, 'limit': args.limit}), args)


def cmd_brand(args):
    output(api_get(f'/brands/{urllib.parse.quote(args.brand)}', {'limit': args.limit}), args)


def cmd_notes(args):
    output(api_get('/notes', {'search': args.query, 'limit': args.limit}), args)


def cmd_accords(args):
    output(api_get('/accords', {'search': args.query}), args)


def cmd_match(args):
    output(api_get('/fragrances/match', {
        'accords': args.accords, 'top': args.top, 'middle': args.middle,
        'base': args.base, 'limit': args.limit,
    }), args)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description='Consulta la API de Fragella.', epilog='Agrega --json a cualquier comando para ver la respuesta cruda.')
    sub = parser.add_subparsers(dest='command', required=True)

    def command(name, func, help_text):
        p = sub.add_parser(name, help=help_text)
        p.add_argument('--json', action='store_true', help='imprime la respuesta cruda de la API')
        p.set_defaults(func=func)
        return p

    p = command('search', cmd_search, 'buscar perfumes por nombre')
    p.add_argument('query')
    p.add_argument('--limit', type=int, default=10)
    p.add_argument('--brand')
    p.add_argument('--gender', choices=['men', 'women', 'unisex'])
    p.add_argument('--notes', help='notas separadas por coma, ej. vanilla,lavender')
    p.add_argument('--page', type=int)

    p = command('show', cmd_show, 'ficha completa del primer resultado')
    p.add_argument('query')

    p = command('id', cmd_id, 'ficha de un perfume por su _id exacto (el "id" de products.json)')
    p.add_argument('id')

    p = command('similar', cmd_similar, 'perfumes parecidos a uno')
    p.add_argument('name')
    p.add_argument('--limit', type=int, default=10)

    p = command('brand', cmd_brand, 'perfumes de una marca')
    p.add_argument('brand')
    p.add_argument('--limit', type=int, default=10)

    p = command('notes', cmd_notes, 'buscar notas olfativas')
    p.add_argument('query', nargs='?')
    p.add_argument('--limit', type=int, default=20)

    p = command('accords', cmd_accords, 'buscar acordes')
    p.add_argument('query', nargs='?')

    p = command('match', cmd_match, 'perfumes que encajan con acordes/notas')
    p.add_argument('--accords', help='ej. woody:100,citrus:80')
    p.add_argument('--top')
    p.add_argument('--middle')
    p.add_argument('--base')
    p.add_argument('--limit', type=int, default=10)

    return parser


if __name__ == '__main__':
    arguments = build_parser().parse_args()
    arguments.func(arguments)
