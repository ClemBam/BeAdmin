---
title: Gestion des paquets
description: Installer, mettre à jour et supprimer des logiciels sous Debian/Ubuntu
category: linux
tags: [linux, paquets, apt]
date: 2026-05-29
---

# Gestion des paquets

## Objectif

Gérer les logiciels installés sur le système.

---

## apt update

Mettre à jour la liste des paquets disponibles.

```bash
sudo apt update
```

⚠️ Ne met pas à jour les logiciels installés.

---

## apt upgrade

Mettre à jour les paquets installés.

```bash
sudo apt upgrade
```

---

## apt install

Installer un logiciel.

```bash
sudo apt install nginx
```

Installer plusieurs logiciels :

```bash
sudo apt install nginx git curl
```

---

## apt remove

Supprimer un logiciel.

```bash
sudo apt remove nginx
```

---

## apt purge

Supprimer un logiciel et ses fichiers de configuration.

```bash
sudo apt purge nginx
```

---

## apt autoremove

Supprimer les dépendances inutilisées.

```bash
sudo apt autoremove
```

---

## apt search

Rechercher un paquet.

```bash
apt search apache
```

---

## apt show

Afficher les informations d'un paquet.

```bash
apt show nginx
```

---

## dpkg

Afficher les paquets installés.

```bash
dpkg -l
```

---

## Vérifier qu'un paquet est installé

```bash
dpkg -l | grep nginx
```

---

## Exercices

Mettre à jour le système :

```bash
sudo apt update
sudo apt upgrade
```

Rechercher Git :

```bash
apt search git
```

Vérifier si SSH est installé :

```bash
dpkg -l | grep openssh
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `apt update` | Mettre à jour les dépôts |
| `apt upgrade` | Mettre à jour les logiciels |
| `apt install` | Installer |
| `apt remove` | Désinstaller |
| `apt purge` | Supprimer complètement |
| `apt search` | Rechercher |
| `dpkg -l` | Lister les paquets |