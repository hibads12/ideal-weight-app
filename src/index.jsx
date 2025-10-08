import React, { useState } from "react";
import "./Affiche.css";

function Affiche() {
  const [taille, setTaille] = useState("");
  const [genre, setGenre] = useState("femme");
  const [poids, setPoids] = useState("");

  const calculerPoids = () => {
    if (!taille) {
      alert("Entrez la taille !");
      return;
    }

    if (taille < 150 || taille > 250) {
      alert("La taille doit être entre 100 et 250 cm !");
      return;
    }

    let result;
    if (genre === "femme") {
      result = taille - 100 - (taille - 150) / 2;
    } else {
      result = taille - 100 - (taille - 150) / 4;
    }

    setPoids(result.toFixed(1));
  };

  return (
    <div className="container">
      <h1 className="title">Taille en CM</h1>

      <input
        type="text"
        value={taille}
        onChange={(e) => setTaille(e.target.value.replace(/[^0-9]/g, ""))}
        placeholder="182"
        className="input"
      />

      <label htmlFor="genre" className="label">
        Genre :
      </label>
      <select
        id="genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="select"
      >
        <option value="femme">Femme</option>
        <option value="homme">Homme</option>
      </select>

      <h1 className="title">Poids idéal (en kg)</h1>
      <input type="text" value={poids} className="input" readOnly />

      <button className="btn" onClick={calculerPoids}>
        Calculer
      </button>
    </div>
  );
}

export default Affiche;
