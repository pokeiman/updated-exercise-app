// Pokeiman - Main App File
import React, { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import RunningExercise from "./components/RunningExercise";
import "./App.css";

function App() {
  // keeping track of what screen we're on. null means show the menu.
  const [activeWorkout, setActiveWorkout] = useState(null);

  // check if a workout is selected
  if (activeWorkout) {
    let workoutScreen;
    
    // figure out which component to show based on the type
    if (activeWorkout.type === "repetition") {
      workoutScreen = <RepetitionExercise name={activeWorkout.name} />;
    } else if (activeWorkout.type === "duration") {
      workoutScreen = <DurationExercise name={activeWorkout.name} />;
    } else if (activeWorkout.type === "running") { // new type for our running exercise!
      workoutScreen = <RunningExercise name={activeWorkout.name} />;
    }

    return (
      <div className="App dark-theme">
        <div className="header">
          {/* back arrow to go home */}
          <button className="back-button" onClick={() => setActiveWorkout(null)}>
            &larr; Back
          </button>
        </div>
        {workoutScreen}
      </div>
    );
  }

  // if nothing is selected, show the main menu
  return (
    <div className="App dark-theme">
      <h1 className="menu-title">Exercises</h1>
      <div className="menu-buttons">
        <button onClick={() => setActiveWorkout({ name: "Push Ups", type: "repetition" })}>
          Push Ups
        </button>
        <button onClick={() => setActiveWorkout({ name: "Plank", type: "duration" })}>
          Plank
        </button>
        <button onClick={() => setActiveWorkout({ name: "Running", type: "running" })}>
          Running
        </button>
      </div>
    </div>
  );
}

export default App;