import { mentionDe, type Etudiant } from '../etudiant';
interface CarteEtudiantProps {
 etudiant: Etudiant;
 onRetirer: (id: number) => void;
}
export default function CarteEtudiant({ etudiant, onRetirer }: CarteEtudiantProps) 
{
 const mention = mentionDe(etudiant.note);
 // Exercice 5 : confirmation avant d'appeler le parent
 function demanderRetrait() {
 if (window.confirm(`Retirer ${etudiant.nom} de la promo ?`)) {
 onRetirer(etudiant.id);
 }
 }
 return (
 // Exercice 4 : classe "echec" ajoutée si la note est inférieure à 10
 <article className={etudiant.note < 10 ? 'carte echec' : 'carte'}>
 <h3>{etudiant.nom}</h3>
 <p>{etudiant.filiere}</p>
 <p>Note : {etudiant.note}/20 · {mention}</p>
 {etudiant.note >= 16 && <p className="felicitations">Félicitations du 
jury</p>}
 <button type="button" onClick={demanderRetrait}>
 Retirer
 </button>
 </article>
 );
}