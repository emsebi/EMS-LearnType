#!/usr/bin/env bash
set -Eeuo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
mode="${1:-install}"
case "$mode" in install|port|update) ;; *) echo "Usage: bash install.sh [install|port|update]" >&2; exit 2;; esac
die(){ printf '%s\n' "$*" >&2; exit 1; }
as_root(){ if [[ $(id -u) == 0 ]]; then "$@"; else command -v sudo >/dev/null || die "Run as root or install sudo."; sudo "$@"; fi; }

if ! command -v docker >/dev/null || ! docker compose version >/dev/null 2>&1; then
  [[ "$mode" == install ]] || die "Docker and Compose v2 are required."
  command -v apt-get >/dev/null || die "Install Docker and Compose v2 for this Linux distribution first."
  echo "Installing Docker and Compose v2 from distribution packages..."
  as_root apt-get update
  if ! command -v docker >/dev/null; then as_root apt-get install -y docker.io; fi
  if ! docker compose version >/dev/null 2>&1; then
    for package in docker-compose-v2 docker-compose-plugin docker-compose; do
      if apt-cache show "$package" 2>/dev/null | grep -Eq '^Version: (2:)?2\.'; then
        as_root apt-get install -y "$package"
        break
      fi
    done
  fi
  docker compose version >/dev/null 2>&1 || die "Compose v2 is unavailable in your distribution packages. Install Docker Compose v2 and rerun: https://docs.docker.com/compose/install/linux/"
fi
if ! docker info >/dev/null 2>&1; then
  if [[ "$mode" == install ]] && command -v systemctl >/dev/null; then as_root systemctl enable --now docker || true; fi
  docker info >/dev/null 2>&1 || die "Cannot access Docker. Run this script with sudo or fix Docker daemon permissions."
fi
# Reuse the Compose project already associated with this checkout (including -p installs).
if [[ -z "${COMPOSE_PROJECT_NAME:-}" ]]; then
  mapfile -t existing_projects < <(docker ps -a --filter "label=com.docker.compose.project.working_dir=$PWD" --filter "label=com.docker.compose.service=learntype" --format '{{.Label "com.docker.compose.project"}}' | sort -u)
  if (( ${#existing_projects[@]} > 1 )); then die "More than one Compose project uses this checkout; specify COMPOSE_PROJECT_NAME explicitly."; fi
  if (( ${#existing_projects[@]} == 1 )); then export COMPOSE_PROJECT_NAME="${existing_projects[0]}"; fi
fi
if [[ "$mode" == update ]]; then
  git pull --ff-only
  docker compose up -d --build
  docker compose ps
  exit
fi
[[ -t 0 ]] || die "Run this installer from an interactive terminal."
current="$(docker compose port learntype 8080 2>/dev/null | head -n1 || true)"
current="${current##*:}"
default="${EMS_PANEL_PORT:-}"
if [[ -z "$default" && -f .env ]]; then
  default="$(sed -n 's/^EMS_PANEL_PORT=\([0-9][0-9]*\)$/\1/p' .env | tail -n1)"
fi
default="${default:-${current:-8095}}"
while true; do
  read -r -p "Panel port [$default]: " port
  port="${port:-$default}"
  if [[ ! "$port" =~ ^[0-9]{1,5}$ ]] || (( 10#$port < 1 || 10#$port > 65535 )); then echo "Enter a port from 1 to 65535."; continue; fi
  port="$((10#$port))"
  if [[ "$port" != "$current" ]]; then
    if { command -v ss >/dev/null && [[ -n "$(ss -H -ltn "sport = :$port" 2>/dev/null)" ]]; } || docker ps --format '{{.Ports}}' | grep -Eq ":$port->"; then
      echo "Port $port is already in use. Choose another."
      continue
    fi
  fi
  break
done
# Prepare the database before exposing the new installation over HTTP.
if [[ "$mode" == install ]]; then
  docker compose build learntype
  docker compose run --rm --no-deps learntype python app.py init-admin
fi
umask 077
tmp="$(mktemp .env.XXXXXX)"
trap 'rm -f -- "$tmp"' EXIT
if [[ -f .env ]]; then awk '!/^EMS_PANEL_PORT=/' .env >"$tmp"; fi
printf 'EMS_PANEL_PORT=%s\n' "$port" >>"$tmp"
# Preserve the old configuration for rollback if Docker cannot bind the new port.
old="$(mktemp .env-backup.XXXXXX)"
had_env=0
if [[ -f .env ]]; then cp .env "$old"; had_env=1; fi
mv "$tmp" .env
export EMS_PANEL_PORT="$port"
if ! docker compose up -d --no-build; then
  if (( had_env )); then mv "$old" .env; else rm -f .env "$old"; fi
  unset EMS_PANEL_PORT
  echo "Port change failed; restored previous configuration. Attempting to restore service." >&2
  docker compose up -d --no-build || true
  exit 1
fi
rm -f "$old"
docker compose ps
echo "Panel: http://SERVER-IP:$port"
echo "Change port later: bash install.sh port"
echo "Update: bash install.sh update"
