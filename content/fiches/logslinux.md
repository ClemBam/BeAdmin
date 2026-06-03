---
title: Journaux système
description: Consulter les logs avec journalctl
category: linux
subcategory: commandes
tags: [linux, logs, systemd]
date: 2026-05-29
---

# Journaux système

## Objectif

Analyser les événements du système.

---

## journalctl

Afficher tous les journaux.

```bash
journalctl
```

---

## Affichage récent

```bash
journalctl -n 50
```

Afficher les 50 dernières lignes.

---

## Suivi en temps réel

```bash
journalctl -f
```

Equivalent de :

```bash
tail -f
```

---

## Logs d'un service

```bash
journalctl -u ssh
```

---

## Logs depuis le dernier démarrage

```bash
journalctl -b
```

---

## Logs critiques uniquement

```bash
journalctl -p err
```

---

## Exemple pratique

Afficher les logs d'Apache :

```bash
journalctl -u apache2
```

---

## Exercices

Voir les derniers événements :

```bash
journalctl -n 20
```

Afficher les logs SSH :

```bash
journalctl -u ssh
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `journalctl` | Tous les logs |
| `-n` | Dernières lignes |
| `-f` | Temps réel |
| `-u` | Service spécifique |
| `-b` | Depuis le dernier boot |
| `-p err` | Erreurs uniquement |