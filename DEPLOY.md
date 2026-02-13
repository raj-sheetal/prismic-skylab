# Deployment Guide: Skylab on HestiaCP (Target: mail.shopflowmail.com)

## 1. HestiaCP Setup
1.  Login to HestiaCP on your server.
2.  Add Web Domain: `mail.shopflowmail.com`
    *   **IP**: Select Server IP.
    *   **SSL**: Enable Let's Encrypt.
    *   **HSTS**: Enable.

## 2. Server Access
SSH into your server:
```bash
ssh ubuntu@mail.shopflowmail.com
```

*Note: If HestiaCP was installed by `root`, the web files might be under `/home/admin` or another user. Check which user owns the domain.*

## 3. Deployment Steps

### A. Clone Repo
```bash
# Example path (adjust based on your Hestia user)
cd /home/admin/web/mail.shopflowmail.com/public_html

# Clone
git clone <YOUR_REPO_URL> .
```

### B. Start with PM2
We have added an `ecosystem.config.js`. You can start both apps at once:

```bash
# Install dependencies in both folders first!
cd backend && npm install && npx prisma migrate deploy && cd ..
cd frontend && npm install && npm run build && cd ..

# Start everything
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

## 4. Nginx Template (HestiaCP)
Create the custom Nginx template for `mail.shopflowmail.com` to proxy traffic:

File: `/usr/local/hestia/data/templates/web/nginx/node-skylab.stpl`

```nginx
server {
    listen      %ip%:%web_ssl_port% ssl http2;
    server_name %domain_idn% %alias_idn%;
    
    ssl_certificate      %ssl_pem%;
    ssl_certificate_key  %ssl_key%;

    # Frontend
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Backend
    location /api/ {
        rewrite ^/api/(.*) /$1 break;
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
    }

    include %home%/%user%/conf/web/%domain%/nginx.ssl.conf_*;
}
```

Then select this **Web Template** (`node-skylab`) in HestiaCP for the domain.

