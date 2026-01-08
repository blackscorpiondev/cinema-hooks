import React from "react";

/*
 * Composant Filter - Formulaire de filtrage pour les films
 * @param {Function} setFilterTitle - Fonction pour définir le filtre par titre
 * @param {Function} setFilterRating - Fonction pour définir le filtre par note
 * Permet aux utilisateurs de filtrer les films par titre ou par note minimale
 */
function Filter({ setFilterTitle, setFilterRating }) {
  return (
    <div className="filter-container">
      <h2>Filtrer les films</h2>
      <div className="filter-group">
        <label htmlFor="title-filter">Par titre:</label>
        <input
          id="title-filter"
          type="text"
          placeholder="Filtrer par titre"
          onChange={e => setFilterTitle(e.target.value)}
        />
      </div>
      <div className="filter-group">
        <label htmlFor="rating-filter">Note minimale:</label>
        <input
          id="rating-filter"
          type="number"
          min="0"
          max="5"
          step="0.5"
          placeholder="Note minimale (0-5)"
          onChange={e => setFilterRating(parseFloat(e.target.value) || 0)}
        />
      </div>
    </div>
  );
}

export default Filter;
