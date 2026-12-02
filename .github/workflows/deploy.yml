#!/bin/bash

set -e

APP_DIR="$HOME/simple-calculator"
APP_USER=$(whoami)

echo "========== Deployment Started =========="

# 1. Install required system dependencies

echo "Installing system dependencies..."

sudo apt-get update

sudo apt-get install -y \
    python3 \
    python3-pip \
    python3-venv \
    nginx

# 2. Configure FastAPI backend

echo "Setting up FastAPI backend..."

cd "$APP_DIR/backend"

if [ ! -d "venv" ]; then
    python3 -m venv venv
fi

venv/bin/pip install -r requirements.txt

# 3. Create FastAPI systemd service

echo "Configuring FastAPI service..."

sudo tee /etc/systemd/system/calculator.service > /dev/null <<EOF
[Unit]
Description=FastAPI Calculator Application
After=network.target

[Service]
User=$APP_USER
WorkingDirectory=$APP_DIR/backend
ExecStart=$APP_DIR/backend/venv/bin/uvicorn main:app --host 127.0.0.1 --port 8000
Restart=always

[Install]
WantedBy=multi-user.target
EOF

# 4. Start FastAPI service

sudo systemctl daemon-reload
sudo systemctl enable calculator
sudo systemctl restart calculator

# 5. Deploy React production build

echo "Deploying React frontend..."

sudo mkdir -p /var/www/calculator

sudo cp -r "$APP_DIR/frontend/dist/." /var/www/calculator/

# 6. Configure Nginx

echo "Configuring Nginx..."

sudo tee /etc/nginx/sites-available/calculator > /dev/null <<'EOF'
server {
    listen 80;
    server_name _;

    root /var/www/calculator;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:8000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
EOF

# 7. Enable Nginx configuration

sudo ln -sf /etc/nginx/sites-available/calculator \
    /etc/nginx/sites-enabled/calculator

sudo rm -f /etc/nginx/sites-enabled/default

# 8. Test and restart Nginx

sudo nginx -t
sudo systemctl enable nginx
sudo systemctl restart nginx

echo "========== Deployment Completed =========="