# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh


  1) Create EC2 + Security Group

  - In AWS EC2: launch Ubuntu 22.04.
  - Security Group inbound:
      - SSH 22 (your IP)
      - HTTP 80 (0.0.0.0/0)
      - HTTPS 443 (0.0.0.0/0) — optional now, needed for SSL

  2) SSH into the instance

  ssh -i /path/to/key.pem ubuntu@EC2_PUBLIC_IP

  3) Update and install Node + Nginx

  sudo apt update && sudo apt upgrade -y
  sudo apt install -y nginx git
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt install -y nodejs
  node -v
  npm -v

  4) Clone your repo

  cd /var/www
  sudo mkdir -p valr && sudo chown -R $USER:$USER valr
  cd valr
  git clone https://github.com/betopiacloud-coder/VALR-backend.git .

  5) Install deps + build

  npm install
  npm run build

  6) Configure Nginx to serve the Vite build
  Create a site config:

  sudo tee /etc/nginx/sites-available/valr <<'EOF'
  server {
    listen 80;
    server_name _;

    root /var/www/valr/dist;
    index index.html;

    location / {
      try_files $uri /index.html;
    }
  }
  EOF

  Enable it:

  sudo rm -f /etc/nginx/sites-enabled/default
  sudo ln -s /etc/nginx/sites-available/valr /etc/nginx/sites-enabled/valr
  sudo nginx -t
  sudo systemctl restart nginx

  7) Visit your site

  - Open: http://EC2_PUBLIC_IP

  ———

  ## If you want HTTPS (recommended)

  Install certbot and get SSL:

  sudo apt install -y certbot python3-certbot-nginx
  sudo certbot --nginx -d yourdomain.com

  ———

  ## If you meant a Node backend (Express) instead

  Replace steps 5–7 with this:

  Install deps + run with PM2

  npm install
  npm run build   # if your backend has a build step
  sudo npm i -g pm2
  pm2 start npm --name valr-api -- start
  pm2 save

  sudo tee /etc/nginx/sites-available/valr-api <<'EOF'
  server {
    listen 80;
    server_name _;

    location / {
      proxy_pass http://localhost:5000; # your API port
      proxy_http_version 1.1;
      proxy_set_header Host $host;
      proxy_cache_bypass $http_upgrade;
    }
  }
  Enable + restart Nginx as above.
