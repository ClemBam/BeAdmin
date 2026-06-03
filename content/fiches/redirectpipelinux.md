---
title: Redirections et Pipes
description: Combiner et rediriger les commandes Linux
category: linux
tags: [linux, shell]
date: 2026-05-29
---

# Redirections et Pipes

## Objectif

Manipuler les flux d'entrée et de sortie.

---

## >

Écrire dans un fichier.

```bash
ls > liste.txt
```

⚠️ Écrase le contenu existant.

---

## >>

Ajouter à la fin d'un fichier.

```bash
echo "Nouvelle ligne" >> notes.txt
```

---

## <

Utiliser un fichier comme entrée.

```bash
sort < liste.txt
```

---

## Pipe |

Transmettre la sortie d'une commande à une autre.

```bash
commande1 | commande2
```

---

## Exemples

Afficher uniquement les fichiers texte :

```bash
ls | grep ".txt"
```

---

Chercher un processus :

```bash
ps aux | grep nginx
```

---

Compter le nombre de lignes :

```bash
cat fichier.txt | wc -l
```

---

## Exercices

Créer un fichier contenant les utilisateurs :

```bash
cat /etc/passwd > utilisateurs.txt
```

Compter les utilisateurs :

```bash
cat /etc/passwd | wc -l
```

---

## À retenir

| Symbole | Description |
|----------|------------|
| `>` | Écraser un fichier |
| `>>` | Ajouter |
| `<` | Lire depuis un fichier |
| `|` | Relier deux commandes |