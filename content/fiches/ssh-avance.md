---
title: SSH avancé
description: Tunnels, clés, config et transferts de fichiers
category: linux
tags: [linux, ssh, securite, reseau]
difficulty: intermédiaire
date: 2026-05-29
---

# SSH avancé

## Objectif

Maîtriser SSH au-delà de la simple connexion.

---

## Authentification par clé

### Générer une paire de clés

```bash
ssh-keygen -t ed25519 -C "mon@email.com"
```

Résultat :

```text
~/.ssh/id_ed25519      → clé privée (à garder secrète)
~/.ssh/id_ed25519.pub  → clé publique (à partager)
```

### Copier la clé sur le serveur

```bash
ssh-copy-id utilisateur@192.168.1.10
```

Ou manuellement :

```bash
cat ~/.ssh/id_ed25519.pub >> ~/.ssh/authorized_keys
```

---

## Fichier de configuration SSH

Créer `~/.ssh/config` :

```text
Host monserveur
    HostName 192.168.1.10
    User admin
    Port 22
    IdentityFile ~/.ssh/id_ed25519
```

Connexion simplifiée :

```bash
ssh monserveur
```

---

## Tunnels SSH

### Tunnel local (Local Port Forwarding)

Accéder à un service distant via un port local :

```bash
ssh -L 8080:localhost:80 user@serveur
```

`localhost:8080` accède au port 80 du serveur.

### Tunnel dynamique (SOCKS Proxy)

```bash
ssh -D 1080 user@serveur
```

---

## Transfert de fichiers

### scp

```bash
# Envoyer
scp fichier.txt user@serveur:/home/user/

# Recevoir
scp user@serveur:/home/user/fichier.txt .

# Dossier complet
scp -r dossier/ user@serveur:/home/user/
```

### rsync

Plus efficace que scp pour les synchronisations :

```bash
rsync -avz dossier/ user@serveur:/backup/
```

Options :

| Option | Description |
|--------|-------------|
| `-a` | Mode archive |
| `-v` | Verbeux |
| `-z` | Compression |
| `--delete` | Supprimer les fichiers absents en local |

---

## Sécurisation du serveur SSH

Éditer `/etc/ssh/sshd_config` :

```text
Port 2222                    # Changer le port
PermitRootLogin no           # Interdire root
PasswordAuthentication no    # Clés uniquement
MaxAuthTries 3               # Limite tentatives
```

Redémarrer :

```bash
sudo systemctl restart ssh
```

---

## À retenir

| Commande | Description |
|----------|-------------|
| `ssh-keygen` | Générer une clé |
| `ssh-copy-id` | Copier la clé |
| `ssh -L` | Tunnel local |
| `rsync -avz` | Synchronisation |
| `~/.ssh/config` | Configuration |