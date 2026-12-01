const ecole = 'Groupe ISI';
const annee = 2026;
export default function Bienvenue() {
 return (
 <header className="bienvenue">
 <h1>Bienvenue à {ecole}</h1>
 <p>Promotion Master 1 · {annee}-{annee + 1}</p>
 </header>
 );
}