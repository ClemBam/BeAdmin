---
title: Gestion des processus
description: Surveiller et gérer les programmes en cours d'exécution
category: linux
tags: [linux, processus, administration]
date: 2026-05-29
---

# Gestion des processus

## Objectif

Identifier, surveiller et arrêter des processus.

---

## ps

Afficher les processus en cours.

```bash
ps
```

Vue complète :

```bash
ps aux
```

---

## top

Afficher les processus en temps réel.

```bash
top
```

Quitter :

```text
q
```

---

## htop

Version améliorée de top.

```bash
htop
```

Installation :

```bash
sudo apt install htop
```

---

## kill

Arrêter un processus.

```bash
kill PID
```

Exemple :

```bash
kill 1234
```

---

## kill -9

Forcer l'arrêt.

```bash
kill -9 1234
```

⚠️ À utiliser uniquement si le processus refuse de s'arrêter.

---

## pgrep

Trouver le PID d'un processus.

```bash
pgrep nginx
```

---

## pkill

Arrêter un processus par son nom.

```bash
pkill firefox
```

---

## Exercices

Afficher tous les processus :

```bash
ps aux
```

Trouver le PID de ssh :

```bash
pgrep ssh
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `ps aux` | Liste complète des processus |
| `top` | Surveillance temps réel |
| `kill` | Arrêter un processus |
| `kill -9` | Forcer l'arrêt |
| `pgrep` | Trouver un PID |
| `pkill` | Tuer par nom |