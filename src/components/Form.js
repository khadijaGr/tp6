/*import React, { useState } from 'react';

export default function Form() {
  // 1. Utiliser un OBJET pour stocker toutes les données du formulaire
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // 2. Créer une seule fonction générique pour TOUS les champs
  const handleChange = (event) => {
    const { name, value } = event.target;

    // Mise à jour de l'état en utilisant une fonction de mise à jour (prevState)
    setFormData(prevState => ({
      ...prevState, // Copie de TOUTES les anciennes valeurs (important!)
      [name]: value, // Utilisation de crochets pour définir dynamiquement la clé à mettre à jour
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Données complètes :", formData);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <label>Email:</label>
      <input
        type="email"
        name="email" // CRUCIAL : Le 'name' doit correspondre à la clé dans l'objet d'état
        value={formData.email}
        onChange={handleChange} // Utilisation de la fonction générique
      />
      <label>Mot de passe:</label>
      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange} // Utilisation de la fonction générique
      />
      <button type="submit">Connexion</button>
    </form>
  );
}*/