#!/usr/bin/env bash
set -Eeuo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
mode="${1:-install}"
case "$mode" in install|port|update|reset-admin|status) ;; *) echo "Usage: bash install.sh [install|port|update|reset-admin USERNAME|status]" >&2; exit 2;; esac
die(){ printf '%s\n' "$*" >&2; exit 1; }
as_root(){ if [[ $(id -u) == 0 ]]; then "$@"; else command -v sudo >/dev/null || die "Run as root or install sudo."; sudo "$@"; fi; }

docker_repo(){
  [[ -r /etc/os-release ]] || die "Cannot identify distribution."
  . /etc/os-release
  [[ "$ID" == debian || "$ID" == ubuntu ]] || die "Automatic installation supports Debian and Ubuntu; install Docker manually on other distributions."
  local suite="${UBUNTU_CODENAME:-${VERSION_CODENAME:-}}"
  [[ "$suite" =~ ^[a-zA-Z0-9._-]+$ ]] || die "Cannot identify distribution version."
  as_root apt-get update
  as_root apt-get install -y ca-certificates curl
  as_root install -m 0755 -d /etc/apt/keyrings
  if [[ ! -s /etc/apt/keyrings/docker.asc ]]; then
    as_root curl -fsSL "https://download.docker.com/linux/$ID/gpg" -o /etc/apt/keyrings/docker.asc
    as_root chmod a+r /etc/apt/keyrings/docker.asc
  fi
  if ! grep -Rqs "download.docker.com/linux/$ID" /etc/apt/sources.list /etc/apt/sources.list.d 2>/dev/null; then
    printf 'Types: deb\nURIs: https://download.docker.com/linux/%s\nSuites: %s\nComponents: stable\nArchitectures: %s\nSigned-By: /etc/apt/keyrings/docker.asc\n' "$ID" "$suite" "$(dpkg --print-architecture)" | as_root tee /etc/apt/sources.list.d/docker.sources >/dev/null
  fi
  as_root apt-get update
}
if ! command -v docker >/dev/null || ! docker compose version >/dev/null 2>&1; then
  [[ "$mode" == install ]] || die "Docker and Compose v2 are required."
  command -v apt-get >/dev/null || die "Install Docker and Compose v2 for this Linux distribution first."
  echo "Installing Docker / Compose prerequisites..."
  if ! command -v docker >/dev/null; then
    # Fresh host only. Never remove an existing daemon or other containers.
    docker_repo
    as_root apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
  else
    as_root apt-get update
    for package in docker-compose-v2 docker-compose-plugin docker-compose; do
      if apt-cache show "$package" 2>/dev/null | grep -Eq '^Version: (2:)?(2|[3-9]|[1-9][0-9]+)\.'; then
        as_root apt-get install -y "$package"
        break
      fi
    done
    if ! docker compose version >/dev/null 2>&1; then
      docker_repo
      as_root apt-get install -y docker-compose-plugin
    fi
  fi
  docker compose version >/dev/null 2>&1 || die "Docker Compose plugin is required."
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
if [[ "$mode" == status ]]; then
  docker compose ps
  docker compose port learntype 8080
  exit
fi
if [[ "$mode" == reset-admin ]]; then
  [[ -n "${2:-}" ]] || die "Usage: bash install.sh reset-admin USERNAME"
  [[ -t 0 ]] || die "Run from an interactive terminal."
  docker compose exec learntype python app.py admin "$2"
  exit
fi
if [[ "$mode" == update ]]; then
  # Preserve the actual running mapping even for older installs without .env.
  existing_port="$(docker compose port learntype 8080 2>/dev/null | head -n1 || true)"
  existing_port="${existing_port##*:}"
  if [[ -z "${EMS_PANEL_PORT:-}" && ! -f .env && "$existing_port" =~ ^[0-9]+$ ]]; then
    (umask 077; printf 'EMS_PANEL_PORT=%s\n' "$existing_port" > .env)
  fi
  if [[ $(id -u) == 0 && -n "${SUDO_USER:-}" && "$SUDO_USER" != root && "$(stat -c %U .)" == "$SUDO_USER" ]]; then
    sudo -u "$SUDO_USER" git pull --ff-only
  else
    git pull --ff-only
  fi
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
  if [[ -n "$current" ]]; then export EMS_PANEL_PORT="$current"; fi
  echo "Port change failed; restored previous configuration. Attempting to restore service." >&2
  docker compose up -d --no-build || true
  exit 1
fi
rm -f "$old"
docker compose ps
echo "Panel: http://SERVER-IP:$port"
echo "Change port later: bash install.sh port"
echo "Update: bash install.sh update"
echo "Reset admin: bash install.sh reset-admin USERNAME"
