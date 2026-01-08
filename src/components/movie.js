// Importation des bibliothèques et composants nécessaires
import React, { useState } from "react";
import CardMovie from "./CardMovie";
import { movies } from "../data";
import Filter from "./Filter";
import "./movie.css";

// Définition du composant principal Movies
const Movies = () => {
    // États du composant avec useState
    const [movieList, setMovieList] = useState(movies); // Liste complète des films
    const [filterTitle, setFilterTitle] = useState(""); // Filtre par titre
    const [filterRating, setFilterRating] = useState(0); // Filtre par note minimale

    // État pour le formulaire d'ajout de film
    const [movieData, setMovieData] = useState({
        title: "",
        description: "",
        posterURL: "",
        rating: "",
        
    });

    // Gestionnaire d'événements pour les changements dans le formulaire
    const handleChange = (e) => {
        // Met à jour l'état movieData en conservant les valeurs existantes
        // et en modifiant uniquement le champ qui a changé
        setMovieData(prevData => ({
            ...prevData,
            [e.target.name]: e.target.value
        }));
    };

    // Gestionnaire d'événements pour la soumission du formulaire
    const handleSubmit = (e) => {
        e.preventDefault(); // Empêche le rechargement de la page

        // Validation simple pour s'assurer que les champs obligatoires sont remplis
        if (!movieData.title.trim() || !movieData.director.trim() || !movieData.year.trim() || !movieData.rating.trim()) {
            alert("Veuillez remplir tous les champs obligatoires.");
            return;
        }

        // Création d'un nouvel objet film avec un ID unique
        const newMovie = {
            ...movieData,
            id: Date.now() // Génère un ID unique basé sur le timestamp actuel
        };

        // Ajout du nouveau film à la liste existante
        setMovieList(prevList => ([
            ...prevList,
            newMovie
        ]));

        // Réinitialisation du formulaire après l'ajout réussi
        setMovieData({
        title: "",
        description: "",
        posterURL: "",
        rating: "",
        });
    };

    // Filtrage des films selon le titre et la note
    const filteredMovies = movieList.filter((movie) =>
        movie.title.toLowerCase().includes(filterTitle.toLowerCase()) && // Filtre par titre (insensible à la casse)
        movie.rating >= filterRating // Filtre par note minimale
    );

    // Rendu du composant
    return (
        <div>
            {/* Section d'ajout de nouveau film */}
            <div>
                <h2>Add a New Movie</h2>

                {/* Formulaire d'ajout de film */}
                <form onSubmit={handleSubmit}>
                    {/* Champ pour le titre du film */}
                    <div>
                        <label>Title:</label>
                        <input 
                            type="text" 
                            name="title"
                            value={movieData.title}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Champ pour la decription du film */}
                    <div>
                        <label>description:</label>
                        <input 
                            type="text" 
                            name="description"
                            value={movieData.description}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Champ pour la note du film (sur 5) */}
                    <div>
                        <label>Rating:</label>
                        <input 
                            type="number" 
                            step="0.1" 
                            name="rating"
                            value={movieData.rating}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Champ pour l'URL de l'affiche du film */}
                    <div>
                        <label>Poster URL:</label>
                        <input 
                            type="text" 
                            name="poster"
                            value={movieData.poster}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Bouton de soumission du formulaire */}
                    <button type="submit">Add Movie</button>
                </form>
            </div>

            {/* Section de filtrage des films */}
            <Filter setFilterTitle={setFilterTitle} setFilterRating={setFilterRating} />

            {/* Section d'affichage de la liste des films */}
            <h2>Movie List</h2>
            {/* Affichage des films filtrés sous forme de cartes */}
            {
                filteredMovies.map((movieItem) => (
                    <CardMovie key={movieItem.id} movie={movieItem} />
                ))
            }
        </div>
    );
}

// Exportation du composant Movies pour utilisation dans d'autres fichiers
export default Movies;
