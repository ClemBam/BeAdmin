---
title: Permissions Linux
description: Gérer les droits d'accès aux fichiers et dossiers
category: linux
tags: [linux, permissions, securite]
date: 2026-05-29
---

# Permissions Linux

## Objectif

Comprendre et modifier les droits d'accès.

---

## Afficher les permissions

```bash
ls -l
```

Exemple :

```text
-rwxr-xr--
```

Découpage :

```text
rwx r-x r--
│   │   │
│   │   └── Autres utilisateurs
│   └────── Groupe
└────────── Propriétaire
```

---

## Signification

| Lettre | Description |
|----------|------------|
| r | Lecture (Read) |
| w | Écriture (Write) |
| x | Exécution (Execute) |

---

## chmod

Modifier les permissions.

### Ajouter le droit d'exécution

```bash
chmod +x script.sh
```

---

### Retirer l'écriture

```bash
chmod -w fichier.txt
```

---

### Mode numérique

```bash
chmod 755 script.sh
```

Correspondance :

| Valeur | Permission |
|----------|------------|
| 7 | rwx |
| 6 | rw- |
| 5 | r-x |
| 4 | r-- |

Exemple :

```text
755
│││
││└── r-x
│└─── r-x
└──── rwx
```

---

## chown

Changer le propriétaire.

```bash
sudo chown utilisateur fichier.txt
```

---

### Changer propriétaire et groupe

```bash
sudo chown utilisateur:groupe fichier.txt
```

---

## Exemple pratique

Rendre un script exécutable :

```bash
chmod +x sauvegarde.sh
./sauvegarde.sh
```

---

## Exercices

Afficher les permissions :

```bash
ls -l
```

Rendre un script exécutable :

```bash
chmod +x script.sh
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `ls -l` | Voir les permissions |
| `chmod` | Modifier les droits |
| `chmod 755` | Permissions classiques |
| `chown` | Changer le propriétaire |