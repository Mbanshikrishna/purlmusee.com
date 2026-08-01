## EC2 Deployment

This app can be hosted on a single Ubuntu EC2 instance with:

- `Next.js` running on `127.0.0.1:3000`
- `systemd` keeping the app alive
- `nginx` reverse-proxying `purlmusee.com`
- `certbot` issuing TLS certificates
- PostgreSQL provided either by Amazon RDS or a local Postgres server

### 1. Prerequisites

- An EC2 instance running Ubuntu 24.04 or Ubuntu 22.04
- Security group rules open for:
- `22` from your IP
- `80` from `0.0.0.0/0`
- `443` from `0.0.0.0/0`
- DNS `A` record for `purlmusee.com` pointing to the instance public IPv4
- Optional `A` record for `www.purlmusee.com` pointing to the same IP

### 2. Bootstrap the server

Copy the project to the instance, then run:

```bash
sudo bash deploy/scripts/bootstrap-ubuntu.sh
```

That script installs Node.js 20, nginx, certbot, creates the `purlmusee` user, and prepares `/var/www/purlmusee.com/current`.

### 3. Put the app on the server

Example if you cloned directly on the server:

```bash
sudo rsync -a --delete /home/ubuntu/purlmusee.com/ /var/www/purlmusee.com/current/
sudo chown -R purlmusee:www-data /var/www/purlmusee.com
```

### 4. Create the production env file

Create `/etc/purlmusee/purlmusee.env`:

```env
NODE_ENV=production
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/purl_musee
NEXTAUTH_SECRET=replace-with-a-long-random-secret
NEXTAUTH_URL=https://purlmusee.com
RAZORPAY_KEY_ID=rzp_live_xxx
RAZORPAY_KEY_SECRET=your_live_secret
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

Then lock it down:

```bash
sudo chown root:purlmusee /etc/purlmusee/purlmusee.env
sudo chmod 640 /etc/purlmusee/purlmusee.env
```

### 5. Install dependencies and build

```bash
cd /var/www/purlmusee.com/current
sudo -u purlmusee npm install
sudo -u purlmusee npx prisma generate
sudo -u purlmusee npx prisma migrate deploy
sudo -u purlmusee npm run build
```

### 6. Enable the app service

```bash
sudo cp deploy/systemd/purlmusee.service /etc/systemd/system/purlmusee.service
sudo systemctl daemon-reload
sudo systemctl enable --now purlmusee
sudo systemctl status purlmusee
```

### 7. Enable nginx

```bash
sudo cp deploy/nginx/purlmusee.com.conf /etc/nginx/sites-available/purlmusee.com.conf
sudo ln -sf /etc/nginx/sites-available/purlmusee.com.conf /etc/nginx/sites-enabled/purlmusee.com.conf
sudo nginx -t
sudo systemctl reload nginx
```

### 8. Issue SSL certificates

Run this after the DNS records are already pointing to the EC2 instance:

```bash
sudo certbot --nginx -d purlmusee.com -d www.purlmusee.com
```

Certbot will update nginx and create the HTTPS server block for you.

### 9. Useful commands

```bash
sudo systemctl restart purlmusee
sudo systemctl reload nginx
sudo journalctl -u purlmusee -f
```

### 10. Updating the app

After pulling new code:

```bash
cd /var/www/purlmusee.com/current
sudo -u purlmusee npm install
sudo -u purlmusee npx prisma migrate deploy
sudo -u purlmusee npm run build
sudo systemctl restart purlmusee
```
