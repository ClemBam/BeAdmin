# 🛠️ BeAdmin

> Plateforme personnelle d'apprentissage pour devenir administrateur systèmes et réseaux.

[![Status](https://img.shields.io/badge/status-en%20développement-yellow)]()
[![License](https://img.shields.io/badge/license-personnel-blue)]()

---

## 🎯 Objectif

BeAdmin est une plateforme **mono-utilisateur** conçue pour structurer mon apprentissage de l'administration systèmes et réseaux à travers :

- 📄 Des **fiches de cours** condensées
- 🎯 Des **quiz** pour valider les connaissances
- 🧪 Des **labs pratiques** avec des exercices réels
- 📊 Un **suivi de progression** détaillé

---

## 📚 Thèmes couverts

| # | Thème | Description |
|---|---|---|
| 01 | 🐧 **Linux** | Bases, commandes, FS, droits, processus, systemd |
| 02 | 🌐 **Réseau** | OSI/TCP-IP, IP, DNS, DHCP, routage, VLAN |
| 03 | 🪟 **Windows / AD** | Windows Server, Active Directory, GPO |
| 04 | 💻 **Virtualisation** | Hyper-V, VMware, Proxmox, KVM |
| 05 | 📜 **Scripting** | Bash, PowerShell, Python pour l'admin |
| 06 | 🔐 **Sécurité** | SSH, firewall, chiffrement, hardening |
| 07 | 🐳 **Docker** | Conteneurs, images, compose, réseaux |
| 08 | ☁️ **Cloud** | AWS, Azure, concepts cloud, IaC |

---

## 🏗️ Stack technique

- **Frontend** : Next.js 14 (React) + TailwindCSS
- **Backend** : API Routes Next.js + Prisma ORM
- **Base de données** : SQLite (locale, légère, zéro config)
- **Contenu** : Markdown versionné dans le repo

---

## 🚀 Installation (à venir)

```bash
# Cloner le repo
git clone https://github.com/ClemBam/beadmin.git
cd beadmin

# Installer les dépendances
npm install

# Initialiser la base de données
npx prisma migrate dev

# Lancer en mode développement
npm run dev
```

Puis ouvrir : http://localhost:3000

---

## 📁 Structure du projet

```
beadmin/
├── app/              # Pages et routes Next.js
├── components/       # Composants React réutilisables
├── lib/              # Utilitaires (Prisma client, helpers)
├── prisma/           # Schéma et migrations BDD
├── content/          # Fiches, quiz, labs (Markdown)
│   ├── 01-linux/
│   ├── 02-reseau/
│   └── ...
├── public/           # Assets statiques (images, icônes)
└── README.md
```

---

## 📝 Licence

Projet personnel — usage privé uniquement.
