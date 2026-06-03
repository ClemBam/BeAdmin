---
title: Services système avec systemd
description: Gérer les services Linux
category: linux
tags: [linux, systemd, services]
date: 2026-05-29
---

# Services système avec systemd

## Objectif

Administrer les services du système.

---

## systemctl status

Afficher l'état d'un service.

```bash
systemctl status ssh
```

---

## Démarrer un service

```bash
sudo systemctl start apache2
```

---

## Arrêter un service

```bash
sudo systemctl stop apache2
```

---

## Redémarrer

```bash
sudo systemctl restart apache2
```

---

## Recharger la configuration

```bash
sudo systemctl reload apache2
```

---

## Activer au démarrage

```bash
sudo systemctl enable apache2
```

---

## Désactiver au démarrage

```bash
sudo systemctl disable apache2
```

---

## Lister les services

```bash
systemctl list-units --type=service
```

---

## Exercices

Vérifier SSH :

```bash
systemctl status ssh
```

Redémarrer SSH :

```bash
sudo systemctl restart ssh
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `status` | Voir l'état |
| `start` | Démarrer |
| `stop` | Arrêter |
| `restart` | Redémarrer |
| `enable` | Activer au boot |
| `disable` | Désactiver au boot |