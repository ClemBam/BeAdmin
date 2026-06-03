---
title: Commandes d'administration courantes
description: Surveiller l'état du système Linux
category: linux
tags: [linux, administration, supervision]
date: 2026-05-29
---

# Commandes d'administration courantes

## Objectif

Obtenir rapidement des informations sur le système.

---

## hostname

Afficher le nom de la machine.

```bash
hostname
```

---

## hostnamectl

Informations détaillées sur le système.

```bash
hostnamectl
```

Exemple :

```text
Operating System: Debian GNU/Linux
Kernel: Linux 6.x
Architecture: x86_64
```

---

## uptime

Afficher le temps de fonctionnement.

```bash
uptime
```

Exemple :

```text
up 15 days, 4:21
```

---

## date

Afficher la date et l'heure.

```bash
date
```

---

## timedatectl

Afficher la configuration horaire.

```bash
timedatectl
```

---

## df

Afficher l'espace disque.

```bash
df -h
```

Options :

| Option | Description |
|----------|------------|
| `-h` | Format lisible |

---

## du

Afficher la taille d'un dossier.

```bash
du -sh Documents
```

---

## free

Afficher l'utilisation mémoire.

```bash
free -h
```

---

## lscpu

Informations processeur.

```bash
lscpu
```

---

## lsblk

Afficher les disques.

```bash
lsblk
```

---

## uname

Informations sur le noyau.

```bash
uname -a
```

---

## Exemple pratique

Contrôle rapide du serveur :

```bash
hostnamectl
uptime
free -h
df -h
```

---

## Exercices

Vérifier l'espace disque :

```bash
df -h
```

Vérifier la RAM :

```bash
free -h
```

Afficher les disques :

```bash
lsblk
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `hostname` | Nom du serveur |
| `hostnamectl` | Infos système |
| `uptime` | Temps de fonctionnement |
| `date` | Date et heure |
| `timedatectl` | Configuration horaire |
| `df -h` | Espace disque |
| `du -sh` | Taille d'un dossier |
| `free -h` | Utilisation mémoire |
| `lscpu` | Informations CPU |
| `lsblk` | Disques |
| `uname -a` | Informations noyau |