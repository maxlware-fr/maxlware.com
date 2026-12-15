#!/usr/bin/env python3
"""Lance le serveur local de Maxlware XVZ pour tester le site.

Le script installe les dépendances si besoin, démarre Vite, affiche les
adresses et ouvre la page sur ce PC. Ctrl+C arrête le serveur.

Utilisation :
    python scripts/dev.py            # réseau de la maison + ce PC
    python scripts/dev.py --local    # ce PC seulement
    npm start

Options :
    --local        refuse les autres appareils du réseau (127.0.0.1)
    --no-browser   n'ouvre pas le navigateur
"""

from __future__ import annotations

import os
import shutil
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.request
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE_PORT = 5173
TIMEOUT = 90
OPEN_BROWSER = '--no-browser' not in sys.argv
LAN = '--local' not in sys.argv


def npm_command() -> str:
    return 'npm.cmd' if sys.platform == 'win32' else 'npm'


def server_is_up(url: str) -> bool:
    try:
        with urllib.request.urlopen(url, timeout=1) as response:
            return response.status < 500
    except (urllib.error.URLError, OSError):
        return False


def local_ip() -> str:
    """Adresse du PC dans le réseau de la maison."""
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        try:
            sock.connect(('8.8.8.8', 80))  # aucune donnée envoyée
            return sock.getsockname()[0]
        except OSError:
            return '127.0.0.1'


def port_is_free(port: int) -> bool:
    if server_is_up(f'http://127.0.0.1:{port}'):
        return False
    try:
        with socket.create_connection(('127.0.0.1', port), timeout=0.5):
            return False
    except OSError:
        pass
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        try:
            sock.bind(('0.0.0.0', port))
            return True
        except OSError:
            return False


def choose_port() -> int:
    """Premier port libre à partir de 5173, sinon 0."""
    for port in range(BASE_PORT, BASE_PORT + 20):
        if port_is_free(port):
            return port
    return 0


def wait_for_server(process: subprocess.Popen, url: str) -> bool:
    deadline = time.monotonic() + TIMEOUT
    while time.monotonic() < deadline:
        if process.poll() is not None:
            return False
        if server_is_up(url):
            return True
        time.sleep(0.4)
    return False


def print_ready(local_url: str, network_url: str) -> None:
    print()
    print('=' * 52)
    print('  Site prêt')
    print(f'  Sur ce PC         : {local_url}')
    if LAN:
        print(f'  Sur ton téléphone : {network_url}')
        print('  Même Wi-Fi. Ctrl+C pour arrêter.')
    else:
        print('  Ctrl+C pour arrêter.')
    print('=' * 52)
    print()


def stop(process: subprocess.Popen) -> None:
    if process.poll() is not None:
        return
    print('\nArrêt du serveur…')
    if sys.platform == 'win32':
        subprocess.run(
            ['taskkill', '/PID', str(process.pid), '/T', '/F'],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    else:
        process.terminate()
    try:
        process.wait(timeout=5)
    except subprocess.TimeoutExpired:
        process.kill()


def main() -> int:
    npm = shutil.which(npm_command())
    if npm is None:
        print('npm introuvable. Installe Node.js : https://nodejs.org')
        return 1

    if not (ROOT / 'node_modules').is_dir():
        print('Dépendances absentes, installation…')
        if subprocess.run([npm, 'install'], cwd=ROOT).returncode != 0:
            print("Échec de l'installation des dépendances.")
            return 1

    base_local = f'http://127.0.0.1:{BASE_PORT}'
    base_network = f'http://{local_ip()}:{BASE_PORT}'
    if server_is_up(base_local) and (not LAN or server_is_up(base_network)):
        print_ready(base_local, base_network)
        if OPEN_BROWSER:
            webbrowser.open(base_local)
        return 0

    port = choose_port()
    if port == 0:
        print(f'Aucun port libre entre {BASE_PORT} et {BASE_PORT + 19}.')
        return 1
    if port != BASE_PORT:
        print(f'Le port {BASE_PORT} est déjà pris. Utilisation du port {port}.')

    local_url = f'http://127.0.0.1:{port}'
    network_url = f'http://{local_ip()}:{port}'
    target = network_url if LAN else local_url

    script = 'dev:lan' if LAN else 'dev'
    args = [script, '--', '--port', str(port), '--strictPort']
    if port != BASE_PORT:
        args.append('--bypass-lock')  # un autre serveur Vite tourne déjà
    if sys.platform == 'win32':
        command = ['cmd', '/c', npm, 'run', *args]
    else:
        command = [npm, 'run', *args]

    print(f'Démarrage du serveur : {target}')
    process = subprocess.Popen(command, cwd=ROOT)

    if not wait_for_server(process, local_url):
        stop(process)
        print(f'Le serveur ne répond pas après {TIMEOUT} secondes.')
        if LAN and 'node-loopback' in os.environ.get('NODE_OPTIONS', ''):
            print("L'outil qui lance cette commande bloque le réseau de Node.")
            print('Utilise un terminal normal : cmd, PowerShell ou Terminal.')
        return 1

    reachable = not LAN or server_is_up(network_url)
    print_ready(local_url, network_url)

    if not reachable:
        print('Attention : la page ne répond pas sur le réseau.')
        print('Autorise Node.js dans le pare-feu Windows (réseau privé).')
        if 'node-loopback' in os.environ.get('NODE_OPTIONS', ''):
            print("L'outil qui lance cette commande bloque le réseau de Node.")
            print('Utilise un terminal normal : cmd, PowerShell ou Terminal.')
        print()

    if OPEN_BROWSER:
        webbrowser.open(local_url)

    try:
        process.wait()
    except KeyboardInterrupt:
        stop(process)
    return 0


if __name__ == '__main__':
    sys.exit(main())
