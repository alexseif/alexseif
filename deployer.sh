#!/bin/bash
set -e

PROJECT_ROOT="/var/www/alexseif.com"
cd "$PROJECT_ROOT"

echo "⚔️ Resetting Git..."
git reset HEAD --hard
git pull origin master

# --- BACKEND (Symfony 6.4 LTS & MySQL) ---
echo "🐘 Updating Backend & Database..."
cd "$PROJECT_ROOT/backend"
COMPOSER_ALLOW_SUPERUSER=1 composer install --no-dev --optimize-autoloader --no-interaction
php bin/console doctrine:migrations:migrate --no-interaction
php bin/console assets:install public --no-interaction
php bin/console cache:clear

# Ensure entity logo upload directory is readable by Nginx and writable by PHP-FPM
mkdir -p public/uploads/logos
chgrp -R www-data public/uploads/logos 2>/dev/null || true
chmod -R a+rX public/uploads/logos 2>/dev/null || true
chmod 2775 public/uploads/logos 2>/dev/null || true

# --- FRONTEND ---
echo "🏗️ Building Frontend on Server..."
cd "$PROJECT_ROOT/frontend"

# Load NVM/Node 20 if present
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
nvm use 20 2>/dev/null || true

# Install dependencies
npm install --no-audit

# Build the project natively on the server
echo "🔨 Executing Next.js Build..."
NODE_OPTIONS="--max-old-space-size=1024" npm run build

# Sync standalone artifacts and static assets
echo "📦 Syncing Standalone Distribution and Assets..."
rm -rf .standalone
mkdir -p .standalone
if [ -d ".next/standalone/frontend" ]; then
  cp -a .next/standalone/frontend/. .standalone/
  if [ -d ".next/standalone/node_modules" ]; then
    cp -an .next/standalone/node_modules .standalone/ 2>/dev/null || true
  fi
elif [ -d ".next/standalone" ]; then
  cp -a .next/standalone/. .standalone/
fi
mkdir -p .standalone/.next
cp -r .next/static .standalone/.next/
cp -r public .standalone/ 2>/dev/null || true
chmod -R a+rX .standalone .next/static 2>/dev/null || true

# Reload Frontend Service (systemd with PM2 fallback)
echo "♻️ Reloading Frontend Service..."
cd "$PROJECT_ROOT"
pkill -f "next-server" || true
pm2 restart alexseif-frontend --update-env 2>/dev/null || pm2 startOrReload ecosystem.config.cjs --update-env 2>/dev/null || true
pm2 save 2>/dev/null || true

# Verify Frontend and Backend Logo Delivery
echo "🩺 Verifying Frontend and Logo Assets..."
sleep 2
curl -sf http://127.0.0.1:3000/ > /dev/null && echo "✅ Frontend responding on port 3000." || echo "⚠️ Warning: Frontend did not respond on port 3000 yet."
logo_code=$(curl -sk -o /dev/null -w "%{http_code}" https://api.alexseif.com/uploads/logos/saso.svg || true)
echo "🖼️ Backend logo asset check (/uploads/logos/saso.svg): HTTP $logo_code"

echo "✅ Deployment Successful. The machine is serving the story."