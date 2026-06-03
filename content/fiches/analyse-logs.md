---
title: Analyse des logs système
description: Exploiter les journaux pour diagnostiquer des problèmes
category: linux
tags: [linux, logs, diagnostic, administration]
difficulty: intermédiaire
date: 2026-05-29
---

# Analyse des logs système

## Objectif

Lire et exploiter les fichiers de log pour diagnostiquer.

---

## Fichiers de log importants

| Fichier | Contenu |
|---------|---------|
| `/var/log/syslog` | Logs système généraux |
| `/var/log/auth.log` | Authentifications |
| `/var/log/kern.log` | Messages noyau |
| `/var/log/nginx/access.log` | Accès Nginx |
| `/var/log/nginx/error.log` | Erreurs Nginx |
| `/var/log/dpkg.log` | Installations paquets |

---

## Lire les logs

### Afficher un fichier

```bash
cat /var/log/syslog
```

### Dernières lignes

```bash
tail -n 100 /var/log/syslog
```

### Suivi en temps réel

```bash
tail -f /var/log/nginx/access.log
```

### Premières lignes

```bash
head -n 50 /var/log/syslog
```

---

## Rechercher dans les logs

Chercher les erreurs :

```bash
grep "error" /var/log/syslog
```

Chercher les tentatives SSH échouées :

```bash
grep "Failed password" /var/log/auth.log
```

Compter les occurrences :

```bash
grep -c "error" /var/log/nginx/error.log
```

Afficher les lignes avant/après :

```bash
grep -A 3 -B 3 "error" /var/log/syslog
```

---

## journalctl avancé

Logs du boot actuel :

```bash
journalctl -b
```

Logs entre deux dates :

```bash
journalctl --since "2026-05-01" --until "2026-05-29"
```

Logs d'un service en temps réel :

```bash
journalctl -fu nginx
```

Logs de priorité error et plus :

```bash
journalctl -p err -b
```

---

## Rotation des logs

Configuration dans `/etc/logrotate.conf` :

```text
/var/log/nginx/*.log {
    daily
    rotate 14
    compress
    delaycompress
    missingok
    notifempty
}
```

Tester manuellement :

```bash
sudo logrotate -f /etc/logrotate.conf
```

---

## Exemple pratique — Détecter une intrusion

```bash
grep "Failed password" /var/log/auth.log \
  | awk '{print $11}' \
  | sort | uniq -c | sort -nr \
  | head -10
```

---

## À retenir

| Commande | Description |
|----------|-------------|
| `tail -f` | Suivi temps réel |
| `grep "pattern"` | Filtrer |
| `grep -c` | Compter |
| `journalctl -fu` | Service en temps réel |
| `journalctl --since` | Par date |