/* 
 * Base de données des films
 * Contient la collection initiale de films qui sera utilisée dans l'application
 * Chaque film a un titre, une description, une URL d'affiche et une note (rating)
 */
const initialMovies = [
  {
    title: "Inception",
    description: "Un film sur les rêves et la réalité où un voleur spécialisé dans l'extraction d'informations secrets des rêves accepte une dernière mission pour effacer son passé.",
    posterURL: "https://c8.alamy.com/compfr/2jkyd0t/l-affiche-de-film-creation-2010-2jkyd0t.jpg",
    rating: 5
  },
  {
    title: "Interstellar",
    description: "Voyage spatial et relativité du temps. Un groupe d'astronautes voyage à travers un trou de ver dans l'espace pour assurer la survie de l'humanité.",
    posterURL: "https://fr.web.img6.acsta.net/pictures/14/09/24/12/08/158828.jpg",
    rating: 4
  },
  {
    title: "The Matrix",
    description: "Un hacker découvre que la réalité qu'il connaît est une simulation complexe créée par des machines pour asservir l'humanité.",
    posterURL: "https://fr.web.img3.acsta.net/medias/04/34/49/043449_af.jpg",
    rating: 5
  },
  {
    title: "Blade Runner 2049",
    description: "Un agent de police traque des androïdes rebelles dans un futur dystopique, découvrant des secrets qui pourraient changer la société.",
    posterURL: "https://fr.web.img4.acsta.net/pictures/17/08/24/15/18/597734.jpg",
    rating: 4
  }
];

// Exportation nommée pour correspondre à la structure attendue par movie.js
export const movies = initialMovies.map((movie, index) => ({
  id: index + 1,
  title: movie.title,
  director: "Réalisateur inconnu",
  year: 2020,
  rating: movie.rating,
  poster: movie.posterURL
}));

export default initialMovies;
