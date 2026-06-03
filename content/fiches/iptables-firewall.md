---
title: Pare-feu avec iptables et UFW
description: Filtrer le trafic réseau sous Linux
category: linux
tags: [linux, securite, firewall, reseau]
difficulty: intermédiaire
date: 2026-05-29
---

# Pare-feu avec iptables et UFW

## Objectif

Contrôler le trafic réseau entrant et sortant.

---

## UFW — Interface simplifiée

UFW (Uncomplicated Firewall) simplifie la gestion d'iptables.

### Activer UFW

```bash
sudo ufw enable
```

### Vérifier le statut

```bash
sudo ufw status verbose
```

### Autoriser un port

```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
```

### Autoriser un service nommé

```bash
sudo ufw allow ssh
sudo ufw allow http
```

### Bloquer un port

```bash
sudo ufw deny 23/tcp
```

### Supprimer une règle

```bash
sudo ufw delete allow 80/tcp
```

### Autoriser une IP

```bash
sudo ufw allow from 192.168.1.0/24
```

---

## iptables — Contrôle avancé

### Afficher les règles

```bash
sudo iptables -L -v -n
```

### Autoriser SSH

```bash
sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT
```

### Bloquer une IP

```bash
sudo iptables -A INPUT -s 10.0.0.5 -j DROP
```

### Politique par défaut

```bash
sudo iptables -P INPUT DROP
sudo iptables -P FORWARD DROP
sudo iptables -P OUTPUT ACCEPT
```

### Sauvegarder les règles

```bash
sudo iptables-save > /etc/iptables/rules.v4
```

---

## Chaînes iptables

| Chaîne | Description |
|--------|-------------|
| `INPUT` | Trafic entrant vers la machine |
| `OUTPUT` | Trafic sortant de la machine |
| `FORWARD` | Trafic traversant la machine |

## Actions

| Action | Description |
|--------|-------------|
| `ACCEPT` | Autoriser |
| `DROP` | Bloquer silencieusement |
| `REJECT` | Bloquer avec réponse |

---

## Exemple pratique — Serveur web

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

---

## À retenir

| Commande | Description |
|----------|-------------|
| `ufw enable` | Activer le pare-feu |
| `ufw allow` | Autoriser |
| `ufw deny` | Bloquer |
| `ufw status` | État |
| `iptables -L` | Lister les règles |
| `iptables -A` | Ajouter une règle |