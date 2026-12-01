import { useState } from 'react';
export default function Compteur() {
 // [valeur actuelle, fonction de mise à jour] = useState(valeur initiale)
 const [valeur, setValeur] = useState(0);
 // Valeur dérivée : simplement recalculée à chaque rendu
 const double = valeur * 2;
 return (
 <section>
 <h2>Compteur</h2>
 <p>Valeur : {valeur} · double : {double}</p>
 <button type="button" onClick={() => setValeur(v => v - 1)}>-1</button>
 <button type="button" onClick={() => setValeur(v => v + 1)}>+1</button>
 <button type="button" onClick={() => setValeur(0)}>Remettre à zéro</button>
 </section>
 );
}