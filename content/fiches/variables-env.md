---
title: Variables d'environnement
description: Comprendre et manipuler les variables d'environnement Linux
category: linux
tags: [linux, bash, environnement, scripting]
difficulty: intermédiaire
date: 2026-05-29
---

# Variables d'environnement

## Objectif

Gérer les variables d'environnement du système.

---

## Afficher les variables

Toutes les variables :

```bash
env
```

ou :

```bash
printenv
```

Une variable spécifique :

```bash
echo $PATH
echo $HOME
echo $USER
```

---

## Variables importantes

| Variable | Description |
|----------|-------------|
| `PATH` | Chemins des exécutables |
| `HOME` | Dossier personnel |
| `USER` | Utilisateur courant |
| `SHELL` | Shell utilisé |
| `LANG` | Langue du système |
| `PWD` | Répertoire courant |
| `EDITOR` | Éditeur par défaut |

---

## Créer une variable

Temporaire (session actuelle) :

```bash
export MA_VAR="valeur"
echo $MA_VAR
```

---

## Rendre permanent

Ajouter dans `~/.bashrc` :

```bash
echo 'export MA_VAR="valeur"' >> ~/.bashrc
source ~/.bashrc
```

Pour tous les utilisateurs, dans `/etc/environment` :

```text
MA_VAR="valeur"
```

---

## Modifier PATH

Ajouter un dossier au PATH :

```bash
export PATH="$PATH:/opt/monlogiciel/bin"
```

Rendre permanent :

```bash
echo 'export PATH="$PATH:/opt/monlogiciel/bin"' >> ~/.bashrc
```

---

## Fichiers de configuration

| Fichier | Chargement |
|---------|------------|
| `~/.bashrc` | Shell interactif non-login |
| `~/.bash_profile` | Shell de login |
| `/etc/environment` | Système, tous utilisateurs |
| `/etc/profile` | Login, tous utilisateurs |

---

## Variables dans les scripts

```bash
#!/bin/bash

DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"

echo "Connexion à $DB_HOST:$DB_PORT"
```

`${VAR:-valeur_par_defaut}` utilise une valeur par défaut si la variable n'est pas définie.

---

## Fichier .env

Convention pour les projets :

```text
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mabase
APP_SECRET=monsecret
```

Charger :

```bash
export $(cat .env | xargs)
```

Ne jamais committer un `.env` contenant des secrets sur Git.

---

## À retenir

| Commande | Description |
|----------|-------------|
| `env` | Lister toutes les variables |
| `export VAR=val` | Créer une variable |
| `echo $VAR` | Afficher une variable |
| `~/.bashrc` | Persistance utilisateur |
| `/etc/environment` | Persistance système |