---
title: LVM — Gestion logique des disques
description: Gérer les volumes logiques sous Linux
category: linux
tags: [linux, lvm, stockage, administration]
difficulty: intermédiaire
date: 2026-05-29
---

# LVM — Gestion logique des disques

## Objectif

Gérer dynamiquement l'espace disque avec LVM.

---

## Concepts

```text
Disques physiques (PV)
       ↓
Groupe de volumes (VG)
       ↓
Volumes logiques (LV)
       ↓
Systèmes de fichiers
```

| Terme | Description |
|-------|-------------|
| PV | Physical Volume — disque ou partition |
| VG | Volume Group — pool de stockage |
| LV | Logical Volume — volume utilisable |

---

## Créer un volume LVM

### 1. Initialiser le disque physique

```bash
sudo pvcreate /dev/sdb
```

### 2. Créer un groupe de volumes

```bash
sudo vgcreate mon_vg /dev/sdb
```

### 3. Créer un volume logique

```bash
sudo lvcreate -L 10G -n mon_lv mon_vg
```

### 4. Formater et monter

```bash
sudo mkfs.ext4 /dev/mon_vg/mon_lv
sudo mount /dev/mon_vg/mon_lv /mnt/data
```

---

## Étendre un volume

Agrandir le LV de 5 Go :

```bash
sudo lvextend -L +5G /dev/mon_vg/mon_lv
sudo resize2fs /dev/mon_vg/mon_lv
```

---

## Afficher les informations

```bash
sudo pvs    # Volumes physiques
sudo vgs    # Groupes de volumes
sudo lvs    # Volumes logiques
```

---

## Snapshot LVM

Créer une sauvegarde instantanée :

```bash
sudo lvcreate -L 2G -s -n snap_lv /dev/mon_vg/mon_lv
```

Restaurer depuis un snapshot :

```bash
sudo lvconvert --merge /dev/mon_vg/snap_lv
```

---

## Monter automatiquement — /etc/fstab

```text
/dev/mon_vg/mon_lv  /mnt/data  ext4  defaults  0  2
```

---

## À retenir

| Commande | Description |
|----------|-------------|
| `pvcreate` | Initialiser un disque |
| `vgcreate` | Créer un groupe |
| `lvcreate` | Créer un volume |
| `lvextend` | Agrandir |
| `pvs / vgs / lvs` | Afficher infos |