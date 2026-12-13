#!/usr/bin/env python3
"""Crée une release de Maxlware XVZ.

Le script demande si la version change, incrémente le build (AA1 → AA9 → AB1),
met à jour les fichiers, lance le build et crée un zip du dossier dist.

Utilisation :
    python scripts/release.py
    npm run release
"""

from __future__ import annotations

import re
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE_JS = ROOT / 'src' / 'data' / 'site.js'
INDEX_HTML = ROOT / 'index.html'
DIST = ROOT / 'dist'
RELEASES = ROOT / 'releases'

VERSION_RE = re.compile(r"\bversion:\s*'([^']+)'")
BUILD_RE = re.compile(r"\bbuild:\s*'([A-Z]{2}[1-9])'")
BUILD_FORMAT = re.compile(r'^([A-Z])([A-Z])([1-9])$')
SEMVER_RE = re.compile(r'^\d+\.\d+\.\d+$')


def next_build(build: str) -> str:
    """AA1 → AA2 … AA9 → AB1 … AZ9 → BA1 … ZZ9 → erreur."""
    match = BUILD_FORMAT.fullmatch(build)
    if not match:
        raise ValueError(f'Build invalide : {build} (format attendu : AA1)')
    major, minor, digit = match.groups()
    if digit != '9':
        return f'{major}{minor}{int(digit) + 1}'
    if minor != 'Z':
        return f'{major}{chr(ord(minor) + 1)}1'
    if major != 'Z':
        return f'{chr(ord(major) + 1)}A1'
    raise ValueError('Build maximal atteint : ZZ9')


def replace_once(text: str, pattern: re.Pattern, replacement: str, label: str) -> str:
    updated, count = pattern.subn(replacement, text, count=1)
    if count != 1:
        raise ValueError(f'Impossible de mettre à jour {label}')
    return updated


def run(command: str) -> None:
    print(f'$ {command}')
    result = subprocess.run(command, cwd=ROOT, shell=True)
    if result.returncode != 0:
        raise RuntimeError(f'Échec de la commande : {command}')


def main() -> int:
    site_text = SITE_JS.read_text(encoding='utf-8')
    index_text = INDEX_HTML.read_text(encoding='utf-8')
    version_match = VERSION_RE.search(site_text)
    build_match = BUILD_RE.search(site_text)
    if not version_match or not build_match:
        print('Version ou build introuvable dans src/data/site.js.')
        return 1

    version = version_match.group(1)
    build = build_match.group(1)
    print(f'Version actuelle : {version} — build {build}')

    answer = input('Changer de version ? [o/N] ').strip().lower()
    new_version = version
    if answer in {'o', 'oui', 'y', 'yes'}:
        new_version = input('Nouvelle version (format x.y.z, ex. 1.1.0) : ').strip()
        if not SEMVER_RE.fullmatch(new_version):
            print('Version invalide. Format attendu : x.y.z (ex. 1.1.0).')
            return 1

    new_build = next_build(build)
    print(f'Build : {build} → {new_build}')
    if new_version != version:
        print(f'Version : {version} → {new_version}')
    print()

    backups = {
        path: path.read_bytes()
        for path in (SITE_JS, INDEX_HTML, ROOT / 'package.json', ROOT / 'package-lock.json')
        if path.exists()
    }

    try:
        if new_version != version:
            run(f'npm version {new_version} --no-git-tag-version')

        site_text = replace_once(
            site_text, VERSION_RE, f"version: '{new_version}'", 'la version du site'
        )
        site_text = replace_once(site_text, BUILD_RE, f"build: '{new_build}'", 'le build du site')
        SITE_JS.write_text(site_text, encoding='utf-8')

        index_text, count = re.subn(r'data-build="[^"]+"', f'data-build="{new_build}"', index_text, count=1)
        if count != 1:
            raise ValueError("Impossible de mettre à jour l'attribut data-build")
        INDEX_HTML.write_text(index_text, encoding='utf-8')

        run('npm run build')
    except (Exception, KeyboardInterrupt) as error:
        for path, content in backups.items():
            path.write_bytes(content)
        print(f'\nErreur : {error}')
        print('Les fichiers ont été restaurés. Aucune archive créée.')
        return 1

    RELEASES.mkdir(exist_ok=True)
    archive = RELEASES / f'maxlware-{new_version}-{new_build}.zip'
    with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as bundle:
        for path in sorted(DIST.rglob('*')):
            if path.is_file():
                bundle.write(path, path.relative_to(DIST).as_posix())

    size = archive.stat().st_size / (1024 * 1024)
    print(f'\nArchive : {archive}')
    print(f'Taille : {size:.1f} Mo')
    print('Le zip contient le site à la racine (index.html, _redirects, assets, images, fonts, video).')
    print('Cloudflare Pages : Workers & Pages → Create → Pages → Upload assets, puis dépose le zip.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
