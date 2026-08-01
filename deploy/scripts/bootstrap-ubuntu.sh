#!/usr/bin/env bash
set -euo pipefail

APP_USER="purlmusee"
APP_GROUP="www-data"
APP_DIR="/var/www/purlmusee.com/current"
ENV_DIR="/etc/purlmusee"

export DEBIAN_FRONTEND=noninteractive

apt-get update
apt-get install -y curl git nginx certbot python3-certbot-nginx rsync build-essential

if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi

if ! id -u "${APP_USER}" >/dev/null 2>&1; then
  useradd --system --create-home --shell /bin/bash "${APP_USER}"
fi

usermod -aG "${APP_GROUP}" "${APP_USER}"

mkdir -p "${APP_DIR}"
mkdir -p "${ENV_DIR}"

chown -R "${APP_USER}:${APP_GROUP}" /var/www/purlmusee.com
chmod 755 /var/www /var/www/purlmusee.com
chmod 750 "${ENV_DIR}"

systemctl enable nginx
systemctl start nginx

echo "Bootstrap complete."
echo "Next steps:"
echo "1. Sync the app into ${APP_DIR}"
echo "2. Create ${ENV_DIR}/purlmusee.env"
echo "3. Build the app and enable the systemd service"
