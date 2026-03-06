// Pokeiman - Duration Exercise Component
import React, { useState, useEffect } from "react";

const DurationExercise = ({ name }) => {
  // tracking the total seconds and whether the timer is currently ticking
  const [currentSeconds, setCurrentSeconds] = useState(0); 
  const [isTimerOn, setIsTimerOn] = useState(false);

  useEffect(() => {
    let timer;
    
    if (isTimerOn) {
      // add 1 to the time every second
      timer = setInterval(() => {
        setCurrentSeconds((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      // pause the clock
      clearInterval(timer);
    }
    
    // clear interval so it doesn't run twice in the background
    return () => clearInterval(timer);
  }, [isTimerOn]);

  // math to make sure the time looks like 00:00 instead of 0:0
  const formattedMins = String(Math.floor(currentSeconds / 60)).padStart(2, "0");
  const formattedSecs = String(currentSeconds % 60).padStart(2, "0");

  return (
    <div className="exercise-screen">
      <h2>{name}</h2>
      
      <div className="counter">
        {formattedMins}:{formattedSecs}
      </div>

      <div className="button-group">
        <button className="primary-btn" onClick={() => setIsTimerOn(true)}>Start</button>
        <button className="secondary-btn" onClick={() => setIsTimerOn(false)}>Stop</button>
        <button className="secondary-btn" onClick={() => {
            setIsTimerOn(false);
            setCurrentSeconds(0);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default DurationExercise;