---
title: Scripting Bash
description: Écrire des scripts shell pour automatiser des tâches
category: linux
tags: [linux, bash, scripting, automatisation]
difficulty: intermédiaire
date: 2026-05-29
---

# Scripting Bash

## Objectif

Automatiser des tâches répétitives avec des scripts shell.

---

## Structure d'un script

```bash
#!/bin/bash
# Commentaire
echo "Hello World"
```

Le `#!/bin/bash` s'appelle le **shebang** — il indique quel interpréteur utiliser.

Rendre exécutable :

```bash
chmod +x script.sh
./script.sh
```

---

## Variables

```bash
NOM="Alice"
echo "Bonjour $NOM"
```

Variables spéciales :

| Variable | Description |
|----------|-------------|
| `$0` | Nom du script |
| `$1`, `$2` | Arguments |
| `$#` | Nombre d'arguments |
| `$?` | Code retour dernière commande |
| `$$` | PID du script |

---

## Conditions

```bash
if [ "$1" == "admin" ]; then
  echo "Accès autorisé"
else
  echo "Accès refusé"
fi
```

Opérateurs de comparaison :

| Opérateur | Signification |
|-----------|---------------|
| `-eq` | Égal (nombres) |
| `-ne` | Différent |
| `-lt` | Inférieur |
| `-gt` | Supérieur |
| `-z` | Chaîne vide |
| `-f` | Fichier existe |
| `-d` | Dossier existe |

---

## Boucles

### for

```bash
for fichier in *.log; do
  echo "Traitement : $fichier"
done
```

### while

```bash
compteur=0
while [ $compteur -lt 5 ]; do
  echo "Iteration $compteur"
  ((compteur++))
done
```

---

## Fonctions

```bash
saluer() {
  echo "Bonjour $1"
}

saluer "Alice"
saluer "Bob"
```

---

## Exemple pratique — Sauvegarde automatique

```bash
#!/bin/bash

SOURCE="/var/www"
DEST="/backup"
DATE=$(date +%Y-%m-%d)

mkdir -p $DEST
tar -czvf $DEST/site_$DATE.tar.gz $SOURCE

if [ $? -eq 0 ]; then
  echo "Sauvegarde réussie : site_$DATE.tar.gz"
else
  echo "Erreur lors de la sauvegarde"
  exit 1
fi
```

---

## Lecture utilisateur

```bash
read -p "Entrez votre nom : " NOM
echo "Bonjour $NOM"
```

---

## À retenir

| Élément | Syntaxe |
|---------|---------|
| Shebang | `#!/bin/bash` |
| Variable | `NOM="valeur"` |
| Condition | `if [ ... ]; then` |
| Boucle | `for x in ...; do` |
| Fonction | `nom() { ... }` |
| Code retour | `$?` |