---
title: Réseau Linux
description: Diagnostic et administration réseau
category: linux
tags: [linux, reseau]
date: 2026-05-29
---

# Réseau Linux

## Objectif

Diagnostiquer et administrer les connexions réseau.

---

## ip

Afficher les interfaces réseau.

```bash
ip a
```

---

## Afficher les routes

```bash
ip route
```

---

## ping

Tester la connectivité.

```bash
ping google.com
```

Arrêter :

```text
Ctrl + C
```

---

## ssh

Connexion distante sécurisée.

```bash
ssh utilisateur@192.168.1.10
```

---

## scp

Copier des fichiers via SSH.

```bash
scp fichier.txt user@serveur:/home/user/
```

---

## curl

Effectuer une requête HTTP.

```bash
curl https://example.com
```

Afficher uniquement les en-têtes :

```bash
curl -I https://example.com
```

---

## ss

Afficher les ports ouverts.

```bash
ss -tulpn
```

---

## Exercices

Afficher son IP :

```bash
ip a
```

Tester Internet :

```bash
ping 8.8.8.8
```

Afficher les ports ouverts :

```bash
ss -tulpn
```

---

## À retenir

| Commande | Description |
|-----------|-------------|
| `ip a` | Interfaces réseau |
| `ip route` | Routes |
| `ping` | Test réseau |
| `ssh` | Connexion distante |
| `scp` | Copie distante |
| `curl` | Requête HTTP |
| `ss` | Ports ouverts |