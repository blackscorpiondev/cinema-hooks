import React from "react";

/*
 * Composant CardMovie - Affiche une carte pour un film spécifique
 * @param {Object} movie - Objet film contenant id, title, director, year, rating et poster
 * Affiche l'affiche du film, ses informations et sa note
 * Similaire à MovieCard mais adapté pour la structure de données utilisée dans movie.js
 */
function CardMovie({ movie }) {
  // Rendu de la carte du film avec son affiche, informations et note
  return (
    <div className="movie-card" style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "15px",
      margin: "10px",
      width: "250px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      transition: "transform 0.3s ease",
      backgroundColor: "#fff"
    }}>
      <div style={{ height: "300px", overflow: "hidden", marginBottom: "10px" }}>
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={movie.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }}
          />
        ) : (
          <div style={{
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#f5f5f5",
            color: "#777"
          }}>
            Image non disponible
          </div>
        )}
      </div>
      <h3 style={{ margin: "10px 0", color: "#333" }}>{movie.title}</h3>
      {movie.director && <p style={{ color: "#666", fontSize: "14px", marginBottom: "5px" }}>Réalisateur: {movie.director}</p>}
      {movie.year && <p style={{ color: "#666", fontSize: "14px", marginBottom: "10px" }}>Année: {movie.year}</p>}
      {movie.rating && (
        <div style={{ display: "flex", alignItems: "center" }}>
          <span style={{ marginRight: "5px" }}>Note:</span>
          <div>
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} style={{ color: i < movie.rating ? "#FFD700" : "#ccc" }}>
                ★
              </span>
            ))}
          </div>
          <span style={{ marginLeft: "8px", fontWeight: "bold" }}>({movie.rating}/5)</span>
        </div>
      )}
    </div>
  );
}

export default CardMovie;
