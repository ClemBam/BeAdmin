// src/lib/fiche-order.ts
export const ficheOrder: Record<string, Record<string, number>> = {
  débutant: {
    'navigation-linux': 1,
    'archlinux': 2,
    'bash-scripting': 3,
    'commandes-essentielles-linux': 4,
    'cron-planification': 5,
    'gestiondesfichiers': 6,
    'iptables-firewall': 7,
    'logs-linux': 8,
    'lvm-disques': 9,
    'nginx-config': 10,
    'paquetslinux': 11,
    'permissionslinux': 12,
    'processuslinux': 13,
    'recherche': 14,
    'redirectionpipelinux': 15,
    'reseaulinux': 16,
    'ssh-avancees': 17,
    'systemdlinux': 18,
    'utilisateursgroupeslinux': 19,
    'variables-env': 20,
  },
  intermédiaire: {
    'analyse-logs': 1,
    'editeurs-texte': 2,
    'gitkeep': 3,
  },
  avancé: {
    // À remplir selon ton contenu
  },
}

export function getOrderIndex(slug: string, difficulty: string): number {
  return ficheOrder[difficulty]?.[slug] ?? 999
}
