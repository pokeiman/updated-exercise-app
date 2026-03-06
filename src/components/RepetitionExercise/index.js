// Pokeiman - Repetition Exercise Component
import React, { useState } from "react";

const RepetitionExercise = ({ name }) => {
  // keeps track of how many reps the user has completed
  const [repCount, setRepCount] = useState(0);

  return (
    <div className="exercise-screen">
      <h2>{name}</h2>
      
      <div className="counter">{repCount}</div>
      
      <div className="button-group">
        <button className="primary-btn" onClick={() => setRepCount(repCount + 1)}>+1 Rep</button>
        <button className="secondary-btn" onClick={() => setRepCount(0)}>Reset</button>
      </div>
    </div>
  );
};

export default RepetitionExercise;