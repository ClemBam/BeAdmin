---
title: Configuration Nginx
description: Installer et configurer le serveur web Nginx
category: linux
subcategory: dhcp
tags: [linux, nginx, web, services]
difficulty: intermédiaire
date: 2026-05-29
---

# Configuration Nginx

## Objectif

Déployer et configurer un serveur web Nginx.

---

## Installation

```bash
sudo apt update
sudo apt install nginx
sudo systemctl enable nginx
sudo systemctl start nginx
```

Vérifier :

```bash
curl http://localhost
```

---

## Structure des fichiers

```text
/etc/nginx/
├── nginx.conf              → Configuration principale
├── sites-available/        → Configurations disponibles
├── sites-enabled/          → Configurations actives (symlinks)
└── conf.d/                 → Fichiers additionnels
```

---

## Configuration d'un virtual host

Créer `/etc/nginx/sites-available/monsite` :

```nginx
server {
    listen 80;
    server_name monsite.local;

    root /var/www/monsite;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

Activer :

```bash
sudo ln -s /etc/nginx/sites-available/monsite /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## Proxy inverse

Rediriger vers une application Node.js sur le port 3000 :

```nginx
server {
    listen 80;
    server_name app.mondomaine.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## HTTPS avec Certbot

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d monsite.com
```

Renouvellement automatique :

```bash
sudo certbot renew --dry-run
```

---

## Commandes utiles

```bash
sudo nginx -t                          # Tester la configuration
sudo systemctl reload nginx            # Recharger
sudo systemctl status nginx            # Statut
tail -f /var/log/nginx/access.log      # Logs accès
tail -f /var/log/nginx/error.log       # Logs erreurs
```

---

## À retenir

| Élément | Description |
|---------|-------------|
| `/etc/nginx/sites-available/` | Configs disponibles |
| `/etc/nginx/sites-enabled/` | Configs actives |
| `nginx -t` | Tester la config |
| `proxy_pass` | Proxy inverse |
| `certbot` | Certificat SSL gratuit |