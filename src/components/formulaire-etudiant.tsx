import { useState, type FormEvent } from 'react';
import { FILIERES, type Etudiant } from '../etudiant';
interface FormulaireEtudiantProps {
 onAjouter: (donnees: Omit<Etudiant, 'id'>) => void;
}
export default function FormulaireEtudiant({ onAjouter }: FormulaireEtudiantProps) 
{
 // Un état par champ ; la note est gardée en texte pendant la saisie
 const [nom, setNom] = useState('');
 const [filiere, setFiliere] = useState(FILIERES[0]);
 const [note, setNote] = useState('');
 const [erreur, setErreur] = useState('');
 function valider(evenement: FormEvent<HTMLFormElement>) {
 evenement.preventDefault(); // empêche le rechargement de la page
 const nomPropre = nom.trim();
 const noteNombre = Number(note);
 if (nomPropre.length < 2) {
 setErreur('Le nom doit contenir au moins 2 caractères.');
 return;
 }
 if (note === '' || Number.isNaN(noteNombre) || noteNombre < 0 || noteNombre > 
20) {
 setErreur('La note doit être comprise entre 0 et 20.');
 return;
 }
 onAjouter({ nom: nomPropre, filiere, note: noteNombre });
 // Réinitialisation
 setNom('');
 setFiliere(FILIERES[0]);
 setNote('');
 setErreur('');
 }
 return (
 <form className="formulaire" onSubmit={valider} noValidate>
 <h2>Ajouter un étudiant</h2>
 <label>
 Nom complet
 <input value={nom} onChange={e => setNom(e.target.value)} placeholder="Ex. 
Khady Sy" />
 </label>
 <label>
 Filière
 <select value={filiere} onChange={e => setFiliere(e.target.value)}>
 {FILIERES.map(f => (
 <option key={f} value={f}>{f}</option>
 ))}
 </select>
 </label>
 <label>
 Note sur 20
 <input type="number" step="0.25" value={note} onChange={e => 
setNote(e.target.value)} />
 </label>
 {erreur && <p className="erreur">{erreur}</p>}
 <button type="submit">Ajouter</button>
 </form>
 );
}