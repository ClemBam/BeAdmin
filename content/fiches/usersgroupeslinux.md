---
title: Utilisateurs et groupes
description: Gestion des comptes utilisateurs Linux
category: linux
tags: [linux, utilisateurs, administration]
date: 2026-05-29
---

# Utilisateurs et groupes

## Objectif

Administrer les comptes utilisateurs du système.

---

## whoami

Afficher l'utilisateur connecté.

```bash
whoami
```

Exemple :

```text
sio
```

---

## id

Afficher les informations de l'utilisateur.

```bash
id
```

Exemple :

```text
uid=1000(sio)
gid=1000(sio)
groups=1000(sio),27(sudo)
```

---

## useradd

Créer un utilisateur.

```bash
sudo useradd utilisateur
```

---

### Créer avec un dossier personnel

```bash
sudo useradd -m utilisateur
```

---

## passwd

Définir ou modifier un mot de passe.

```bash
sudo passwd utilisateur
```

---

## usermod

Modifier un utilisateur.

Ajouter au groupe sudo :

```bash
sudo usermod -aG sudo utilisateur
```

---

## userdel

Supprimer un utilisateur.

```bash
sudo userdel utilisateur
```

---

### Supprimer avec son dossier personnel

```bash
sudo userdel -r utilisateur
```

---

## groups

Afficher les groupes.

```bash
groups
```

---

## Exemple pratique

Créer un administrateur :

```bash
sudo useradd -m admin
sudo passwd admin
sudo usermod -aG sudo admin
```

---

## Exercices

Créer un utilisateur :

```bash
sudo useradd -m test
```

Définir son mot de passe :

```bash
sudo passwd test
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `whoami` | Utilisateur actuel |
| `id` | Informations utilisateur |
| `useradd` | Créer un utilisateur |
| `passwd` | Modifier un mot de passe |
| `usermod` | Modifier un utilisateur |
| `userdel` | Supprimer un utilisateur |
| `groups` | Afficher les groupes |