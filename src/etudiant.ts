// Modèle de données commun à Angular et React
export interface Etudiant {
 id: number;
 nom: string;
 filiere: string;
 note: number;
}
export const FILIERES: string[] = [
 'Génie logiciel',
 'Réseaux et télécoms',
 'Data science',
 'Cybersécurité'
];
export const ETUDIANTS: Etudiant[] = [
 { id: 1, nom: 'Awa Diop', filiere: 'Génie logiciel', note: 15.5 },
 { id: 2, nom: 'Moussa Ba', filiere: 'Réseaux et télécoms', note: 12 },
 { id: 3, nom: 'Fatou Ndiaye', filiere: 'Data science', note: 17 },
 { id: 4, nom: 'Ibrahima Sarr', filiere: 'Génie logiciel', note: 9.5 },
 { id: 5, nom: 'Aminata Fall', filiere: 'Cybersécurité', note: 13 }
];
// Calcule la mention à partir d'une note sur 20
export function mentionDe(note: number): string {
 if (note >= 16) return 'Très bien';
 if (note >= 14) return 'Bien';
 if (note >= 12) return 'Assez bien';
 if (note >= 10) return 'Passable';
 return 'Ajourné';
}