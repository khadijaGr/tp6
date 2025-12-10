import React, { useState } from 'react';

export default function FormulaireNom() {
  // 1. Initialisation de l'état
  const [nom, setNom] = useState('');

  // 2. Fonction de gestion du changement (Handler)
  const handleChange = (event) => {
    // event.target.value contient la nouvelle valeur tapée
    setNom(event.target.value);
  };

  return (
    <div>
      <label>Entrez votre nom:</label>
      <input
        type="text"
        value={nom} // Étape 2 : Lier l'état à la valeur
        onChange={handleChange} // Étape 3 : Mettre à jour l'état
      />
      <p>Bonjour, **{nom}**</p>
    </div>
  );
}
