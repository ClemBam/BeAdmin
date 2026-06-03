---
title: Recherche de fichiers et de texte
description: Trouver rapidement des fichiers et rechercher du contenu
category: linux
tags: [linux, recherche]
date: 2026-05-29
---

# Recherche de fichiers et de texte

## Objectif

Localiser des fichiers et rechercher du texte dans le système.

---

## find

Rechercher des fichiers ou dossiers.

### Rechercher un fichier

```bash
find . -name "notes.txt"
```

Exemple :

```text
./Documents/notes.txt
```

---

### Rechercher tous les fichiers `.txt`

```bash
find . -name "*.txt"
```

---

### Rechercher un dossier

```bash
find . -type d -name "Documents"
```

---

### Rechercher dans tout le système

```bash
sudo find / -name "nginx.conf"
```

---

## grep

Rechercher du texte dans un fichier.

### Recherche simple

```bash
grep "erreur" logs.txt
```

---

### Ignorer les majuscules/minuscules

```bash
grep -i "erreur" logs.txt
```

---

### Afficher les numéros de ligne

```bash
grep -n "error" logs.txt
```

---

### Recherche récursive

```bash
grep -r "TODO" .
```

---

## Exemple pratique

Trouver tous les fichiers de configuration contenant "Listen":

```bash
grep -r "Listen" /etc
```

---

## Exercices

Trouver tous les fichiers `.log` :

```bash
find . -name "*.log"
```

Chercher le mot "admin" :

```bash
grep "admin" utilisateurs.txt
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `find` | Rechercher un fichier |
| `find -type d` | Rechercher un dossier |
| `grep` | Rechercher du texte |
| `grep -i` | Ignorer la casse |
| `grep -r` | Recherche récursive |