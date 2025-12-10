import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UsersListAxios() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchUsers = async () => {
      try {
        // 1. Requête avec Axios
        const response = await axios.get(
          'https://jsonplaceholder.typicode.com/users'
        );
        // 2. Axios stocke les données dans response.data
        setUsers(response.data);
        // Debug après mise à jour
        console.log("Données récupérées :", response.data);
        // Fin du chargement
        setLoading(false);
      } catch (err) {
        // 3. Gestion des erreurs (erreur réseau ou HTTP)
        console.error("Échec de la récupération :", err.message);

        setError(err);
        setLoading(false);
      }
    };
    // Appel de la fonction interne
    fetchUsers();
  }, []);

  // États d'affichage
  if (loading) return <div>Chargement des utilisateurs...</div>;
  if (error) return <div>Erreur : {error.message}</div>;

  return (
    <div>
      <h2>Liste des utilisateurs (avec Axios)</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UsersListAxios;


/*import React, { useState, useEffect } from "react";
import axios from "axios";

function UsersListAxios() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setUsers(response.data))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Chargement des utilisateurs...</div>;
  if (error) return <div>Erreur : {error.message}</div>;

  return (
    <div>
      <h2>Liste des utilisateurs (avec Axios)</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} – {user.email}
          </li>
        ))}
      </ul>
    </div>
  );}

export default UsersListAxios;*/
