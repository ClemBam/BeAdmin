---
title: Planification avec cron
description: Automatiser l'exécution de tâches à intervalles réguliers
category: linux
tags: [linux, cron, planification, automatisation]
difficulty: intermédiaire
date: 2026-05-29
---

# Planification avec cron

## Objectif

Programmer des tâches automatiques sur Linux.

---

## crontab

Éditer les tâches planifiées de l'utilisateur :

```bash
crontab -e
```

Lister les tâches :

```bash
crontab -l
```

Supprimer toutes les tâches :

```bash
crontab -r
```

---

## Syntaxe

```text
* * * * * commande
│ │ │ │ │
│ │ │ │ └── Jour de la semaine (0-7, 0=dimanche)
│ │ │ └──── Mois (1-12)
│ │ └────── Jour du mois (1-31)
│ └──────── Heure (0-23)
└────────── Minute (0-59)
```

---

## Exemples

| Cron | Description |
|------|-------------|
| `0 2 * * *` | Tous les jours à 2h |
| `*/5 * * * *` | Toutes les 5 minutes |
| `0 9 * * 1` | Tous les lundis à 9h |
| `0 0 1 * *` | Le 1er de chaque mois |
| `@reboot` | Au démarrage |

---

## Exemple pratique

Sauvegarde quotidienne à 3h du matin :

```bash
0 3 * * * /home/sio/scripts/backup.sh >> /var/log/backup.log 2>&1
```

`2>&1` redirige les erreurs dans le même fichier de log.

---

## Variables dans crontab

```bash
SHELL=/bin/bash
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin
MAILTO=admin@example.com

0 6 * * * /scripts/rapport.sh
```

---

## Fichiers système

| Fichier | Description |
|---------|-------------|
| `/etc/crontab` | Cron système |
| `/etc/cron.d/` | Fichiers cron supplémentaires |
| `/etc/cron.daily/` | Scripts quotidiens |
| `/etc/cron.weekly/` | Scripts hebdomadaires |

---

## À retenir

| Élément | Description |
|---------|-------------|
| `crontab -e` | Éditer |
| `crontab -l` | Lister |
| `* * * * *` | min heure jour mois semaine |
| `*/n` | Tous les n |
| `@reboot` | Au démarrage |