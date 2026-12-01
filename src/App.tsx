import { useEffect, useState } from 'react';
import Bienvenue from './components/bienvenue';
import CarteEtudiant from './components/carte-etudiant';
import FormulaireEtudiant from './components/formulaire-etudiant';
import { FILIERES, type Etudiant } from './etudiant';
import './App.css';
type Statut = 'chargement' | 'ok' | 'erreur';
type Tri = 'ajout' | 'croissant' | 'decroissant';
export default function App() {
 const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
 const [statut, setStatut] = useState<Statut>('chargement');
 const [filtre, setFiltre] = useState('Toutes');
 const [tri, setTri] = useState<Tri>('ajout');
 useEffect(() => {
 let annule = false;
 fetch('/etudiants.json')
 .then(reponse => {
 if (!reponse.ok) {
 throw new Error(`Erreur HTTP ${reponse.status}`);
 }
 return reponse.json() as Promise<Etudiant[]>;
 })
 .then(donnees => {
 if (!annule) {
 setEtudiants(donnees);
 setStatut('ok');
 }
 })
 .catch(() => {
 if (!annule) {
 setStatut('erreur');
 }
 });
 return () => {
 annule = true;
 };
 }, []);
 function retirerEtudiant(id: number) {
 setEtudiants(liste => liste.filter(e => e.id !== id));
 }
 function ajouterEtudiant(donnees: Omit<Etudiant, 'id'>) {
 setEtudiants(liste => {
 const id = Math.max(0, ...liste.map(e => e.id)) + 1;
 return [...liste, { id, ...donnees }];
 });
 }
 // Exercice 1 : filtre
 const filtres = filtre === 'Toutes'
 ? etudiants
 : etudiants.filter(e => e.filiere === filtre);
 // Exercice 2 : tri sur une copie
 let affiches = filtres;
 if (tri === 'croissant') affiches = [...filtres].sort((a, b) => a.note - b.note);
 if (tri === 'decroissant') affiches = [...filtres].sort((a, b) => b.note -
a.note);
 // Exercice 3 : moyenne de toute la promo
 const moyenne = etudiants.length === 0
 ? 'non disponible'
 : (etudiants.reduce((total, e) => total + e.note, 0) / 
etudiants.length).toFixed(2);
 if (statut === 'chargement') {
 return (
 <main className="page">
 <Bienvenue />
 <p className="info">Chargement de la promo en cours.</p>
 </main>
 );
 }
 if (statut === 'erreur') {
 return (
 <main className="page">
 <Bienvenue />
 <p className="erreur">
 Impossible de charger etudiants.json. Vérifiez que le fichier est dans 
public/.
 </p>
 </main>
 );
 }
 return (
 <main className="page">
 <Bienvenue />
 <p className="compteur">{etudiants.length} étudiant(s) dans la promo</p>
 <p>Moyenne : {moyenne}</p>
 <FormulaireEtudiant onAjouter={ajouterEtudiant} />
 <div className="outils">
 <label>
 Filière
 <select value={filtre} onChange={e => setFiltre(e.target.value)}>
 <option value="Toutes">Toutes</option>
 {FILIERES.map(f => (
 <option key={f} value={f}>{f}</option>
 ))}
 </select>
 </label>
 <label>
 Tri
 <select value={tri} onChange={e => setTri(e.target.value as Tri)}>
 <option value="ajout">Ordre d'ajout</option>
 <option value="croissant">Note croissante</option>
 <option value="decroissant">Note décroissante</option>
 </select>
 </label>
 </div>
 {affiches.length > 0 ? (
 <section className="liste">
 {affiches.map(e => (
 <CarteEtudiant key={e.id} etudiant={e} onRetirer={retirerEtudiant} />
 ))}
 </section>
 ) : (
 <p className="info">Aucun étudiant à afficher.</p>
 )}
 </main>
 );
}