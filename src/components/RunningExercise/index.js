// Pokeiman - Running Exercise with Lap Tracker
import React, { useState, useEffect } from "react";

const RunningExercise = ({ name }) => {
  // tracking total seconds and if the timer is ticking
  const [currentSeconds, setCurrentSeconds] = useState(0); 
  const [isTimerOn, setIsTimerOn] = useState(false);
  
  // new state to hold our array of saved lap times!
  const [laps, setLaps] = useState([]);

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
    
    // clear interval so it doesn't run twice
    return () => clearInterval(timer);
  }, [isTimerOn]);

  // formatting the time to look like 00:00
  const formattedMins = String(Math.floor(currentSeconds / 60)).padStart(2, "0");
  const formattedSecs = String(currentSeconds % 60).padStart(2, "0");
  const currentTime = `${formattedMins}:${formattedSecs}`;

  // function to save the exact current time to our laps array
  const recordLap = () => {
    // we keep the old laps and add the new one at the end
    setLaps([...laps, currentTime]);
  };

  return (
    <div className="exercise-screen">
      <h2>{name}</h2>
      
      <div className="counter">
        {currentTime}
      </div>

      <div className="button-group">
        <button className="primary-btn" onClick={() => setIsTimerOn(true)}>Start</button>
        <button className="secondary-btn" onClick={() => setIsTimerOn(false)}>Stop</button>
        <button className="secondary-btn" onClick={() => {
            setIsTimerOn(false);
            setCurrentSeconds(0);
            setLaps([]); // Clear the laps when we reset the whole timer!
          }}
        >
          Reset
        </button>
      </div>

      {/* the new record lap button */}
      <div className="button-group" style={{ marginTop: '20px' }}>
        <button 
          className="primary-btn" 
          onClick={recordLap} 
          disabled={!isTimerOn && currentSeconds === 0}
        >
          Record Lap
        </button>
      </div>

      {/* displaying the number of laps using .map() */}
      <div style={{ marginTop: '30px', width: '100%', maxWidth: '300px', textAlign: 'left' }}>
        {laps.length > 0 && <h3 style={{ borderBottom: '1px solid #2c2c2e', paddingBottom: '10px' }}>Lap Times:</h3>}
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {laps.map((lapTime, index) => (
            <li key={index} style={{ fontSize: '18px', margin: '10px 0', color: '#a0a0a5', display: 'flex', justifyContent: 'space-between' }}>
              <span>Lap {index + 1}</span> 
              <span style={{ color: '#ffffff', fontWeight: 'bold' }}>{lapTime}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RunningExercise;