---
title: Gestion des fichiers
description: Créer, copier, déplacer et supprimer des fichiers
category: linux
tags: [linux, fichiers]
date: 2026-05-29
---

# Gestion des fichiers et répertoires

## Objectif

Manipuler les fichiers et dossiers depuis le terminal.

---

## touch

Créer un fichier vide.

```bash
touch notes.txt
```

Créer plusieurs fichiers :

```bash
touch index.html style.css app.js
```

---

## mkdir

Créer un répertoire.

```bash
mkdir projet
```

Créer une arborescence complète :

```bash
mkdir -p projet/src/tests
```

---

## cp

Copier un fichier.

```bash
cp fichier.txt copie.txt
```

Copier un répertoire :

```bash
cp -r projet sauvegarde
```

---

## mv

Déplacer ou renommer.

Renommer :

```bash
mv ancien.txt nouveau.txt
```

Déplacer :

```bash
mv fichier.txt Documents/
```

---

## rm

Supprimer un fichier.

```bash
rm notes.txt
```

Supprimer un dossier :

```bash
rm -r projet
```

Suppression forcée :

```bash
rm -rf projet
```

⚠️ Attention : suppression définitive.

---

## rmdir

Supprimer un dossier vide.

```bash
rmdir ancien_dossier
```

---

## Exercices

Créer un dossier :

```bash
mkdir tp_linux
```

Créer un fichier :

```bash
touch tp_linux/notes.txt
```

Copier le fichier :

```bash
cp tp_linux/notes.txt tp_linux/copienotes.txt
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `touch` | Créer un fichier |
| `mkdir` | Créer un dossier |
| `cp` | Copier |
| `mv` | Déplacer ou renommer |
| `rm` | Supprimer |
| `rmdir` | Supprimer un dossier vide |