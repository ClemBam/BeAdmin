---
title: Archives et compression
description: Sauvegarder, compresser et extraire des fichiers
category: linux
tags: [linux, archive, sauvegarde]
date: 2026-05-29
---

# Archives et compression

## Objectif

Créer et extraire des archives.

---

## tar

Créer une archive.

```bash
tar -cvf sauvegarde.tar dossier/
```

Options :

| Option | Description |
|----------|------------|
| `c` | Créer |
| `v` | Mode verbeux |
| `f` | Nom du fichier |

---

## Extraire une archive

```bash
tar -xvf sauvegarde.tar
```

---

## tar.gz

Créer une archive compressée.

```bash
tar -czvf sauvegarde.tar.gz dossier/
```

---

## Extraire une archive compressée

```bash
tar -xzvf sauvegarde.tar.gz
```

---

## gzip

Compresser un fichier.

```bash
gzip fichier.log
```

Résultat :

```text
fichier.log.gz
```

---

## gunzip

Décompresser.

```bash
gunzip fichier.log.gz
```

---

## zip

Créer une archive ZIP.

```bash
zip archive.zip fichier.txt
```

Plusieurs fichiers :

```bash
zip archive.zip *.txt
```

---

## unzip

Extraire un ZIP.

```bash
unzip archive.zip
```

---

## Exemple pratique

Sauvegarder le dossier web :

```bash
tar -czvf site.tar.gz /var/www
```

---

## Exercices

Créer une archive :

```bash
tar -czvf projet.tar.gz projet/
```

Extraire :

```bash
tar -xzvf projet.tar.gz
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `tar -cvf` | Créer une archive |
| `tar -xvf` | Extraire |
| `tar -czvf` | Créer une archive compressée |
| `tar -xzvf` | Extraire une archive compressée |
| `gzip` | Compresser |
| `gunzip` | Décompresser |
| `zip` | Archive ZIP |
| `unzip` | Extraire ZIP |