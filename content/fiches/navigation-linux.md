---
title: Navigation Linux
description: Se déplacer dans l'arborescence Linux
category: linux
tags: [linux, terminal, navigation]
date: 2026-05-29
---

# Navigation Linux

## Objectif

Apprendre à se déplacer dans l'arborescence du système.

## Structure Linux

```text
/
├── home
├── etc
├── var
├── usr
└── tmp
```

| Répertoire | Description |
|------------|-------------|
| `/` | Racine du système |
| `/home` | Dossiers utilisateurs |
| `/etc` | Configuration système |
| `/var` | Logs et données variables |
| `/usr` | Programmes installés |
| `/tmp` | Fichiers temporaires |

---

## pwd

Afficher le répertoire courant.

```bash
pwd
```

Exemple :

```text
/home/sio/Documents
```

---

## ls

Lister le contenu du répertoire.

```bash
ls
```

### Affichage détaillé

```bash
ls -l
```

### Afficher les fichiers cachés

```bash
ls -a
```

### Affichage complet

```bash
ls -la
```

---

## cd

Changer de répertoire.

### Entrer dans un dossier

```bash
cd Documents
```

### Retour au dossier personnel

```bash
cd ~
```

### Remonter d'un niveau

```bash
cd ..
```

### Retour au dossier précédent

```bash
cd -
```

---

## Exercices

### Afficher le dossier courant

```bash
pwd
```

### Aller dans Documents

```bash
cd Documents
```

### Afficher tous les fichiers

```bash
ls -la
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `pwd` | Afficher le répertoire courant |
| `ls` | Lister les fichiers |
| `ls -la` | Liste détaillée |
| `cd dossier` | Entrer dans un dossier |
| `cd ..` | Remonter |
| `cd ~` | Retour au dossier personnel |
| `cd -` | Retour au dossier précédent |