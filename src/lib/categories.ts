export type Category = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  color: string;
  subcategories: Subcategory[];
};

export type Subcategory = {
  id: string;
  name: string;
  description: string;
};

export const categories: Category[] = [
  {
    id: "linux",
    name: "Linux",
    emoji: "🐧",
    description: "Bases, commandes, système de fichiers",
    color: "from-yellow-500/20 to-yellow-600/20",
    subcategories: [
      { id: "commandes", name: "Commandes de base", description: "pwd, ls, cd, cp, mv..." },
      { id: "processus", name: "Processus", description: "ps, kill, systemd, signaux..." },
      { id: "gestion-fichiers", name: "Gestion des fichiers", description: "Permissions, propriétaires, liens..." },
      { id: "utilisateurs", name: "Utilisateurs & Groupes", description: "useradd, sudoers, permissions..." },
    ],
  },
  {
    id: "reseau",
    name: "Réseau",
    emoji: "🌐",
    description: "TCP/IP, DNS, DHCP, VoIP",
    color: "from-blue-500/20 to-blue-600/20",
    subcategories: [
      { id: "dhcp", name: "DHCP", description: "Configuration, serveur DHCP..." },
      { id: "dns", name: "DNS", description: "Résolution, serveurs DNS, BIND..." },
      { id: "ssh", name: "SSH", description: "Connexion distante sécurisée..." },
      { id: "voip", name: "VoIP", description: "Voice over IP, protocoles..." },
    ],
  },
  {
    id: "securite",
    name: "Sécurité",
    emoji: "🔒",
    description: "Cryptographie, firewall, hardening",
    color: "from-red-500/20 to-red-600/20",
    subcategories: [
      { id: "cryptographie", name: "Cryptographie", description: "Chiffrement, certificats..." },
      { id: "firewall", name: "Firewall", description: "iptables, ufw, règles..." },
      { id: "hardening", name: "Hardening", description: "Sécurisation système..." },
      { id: "pentest", name: "Pentest", description: "Tests de pénétration..." },
    ],
  },
  {
    id: "virtualisation",
    name: "Virtualisation",
    emoji: "📦",
    description: "Docker, KVM, Proxmox",
    color: "from-purple-500/20 to-purple-600/20",
    subcategories: [
      { id: "docker", name: "Docker", description: "Conteneurs, images, compose..." },
      { id: "proxmox", name: "Proxmox", description: "Virtualisation, LXC..." },
      { id: "kubernetes", name: "Kubernetes", description: "Orchestration, pods..." },
    ],
  },
  {
    id: "scripting",
    name: "Scripting",
    emoji: "⚙️",
    description: "Bash, PowerShell, Python",
    color: "from-green-500/20 to-green-600/20",
    subcategories: [
      { id: "bash", name: "Bash", description: "Scripts shell, automatisation..." },
      { id: "python", name: "Python", description: "Scripts admin, bibliothèques..." },
      { id: "powershell", name: "PowerShell", description: "Scripts Windows..." },
    ],
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((cat) => cat.id === id);
}

export function getSubcategoryById(categoryId: string, subcategoryId: string) {
  const category = getCategoryById(categoryId);
  return category?.subcategories.find((sub) => sub.id === subcategoryId);
}
