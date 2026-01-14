import React, { useState, useEffect, useRef } from "react";
import bellsound from "./assets/bell.mp3";
import './pomodoro.css';


function Pomodoro() {
  const WORK_TIME = 25 * 60;   // 25 minutes (seconds)
  const BREAK_TIME = 5 * 60;  // 5 minutes (seconds)

  const [isrunning, setisrunning] = useState(false);
  const [timeleft, settimeleft] = useState(WORK_TIME * 1000);
  const [mode, setmode] = useState("WORK");

  const bellRef = useRef(new Audio(bellsound));
  const intervalRef = useRef(null);
  const startTimeRef = useRef(0);
  const remainingRef = useRef(WORK_TIME);

  // ⏱ Timer engine
  useEffect(() => {
    if (!isrunning) return;

    startTimeRef.current = Date.now();

    intervalRef.current = setInterval(() => {
      const delta = Date.now() - startTimeRef.current;
      const secondsPassed = Math.floor(delta / 1000);
      const time = remainingRef.current - secondsPassed;

      if (time <= 0) {
        clearInterval(intervalRef.current);
        setisrunning(false);
        settimeleft(0);
      } else {
        settimeleft(time * 1000);
      }
    }, 500);

    return () => clearInterval(intervalRef.current);
  }, [isrunning]);

  // 🔔 When time hits zero → play bell + switch mode
  useEffect(() => {
    if (timeleft === 0) {
      // play bell
      bellRef.current.currentTime = 0;
      bellRef.current.play();

      switchMode();
    }
  }, [timeleft]);

  const start = () => {
    if (isrunning) return;
    startTimeRef.current = Date.now();
    setisrunning(true);
  };

  const pause = () => {
    setisrunning(false);
    remainingRef.current = Math.ceil(timeleft / 1000);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setisrunning(false);
    setmode("WORK");
    remainingRef.current = WORK_TIME;
    settimeleft(WORK_TIME * 1000);
  };

  const switchMode = () => {
    if (mode === "WORK") {
      setmode("BREAK");
      remainingRef.current = BREAK_TIME;
      settimeleft(BREAK_TIME * 1000);
    } else {
      setmode("WORK");
      remainingRef.current = WORK_TIME;
      settimeleft(WORK_TIME * 1000);
    }
  };

  const formatTime = () => {
    const mins = Math.floor(timeleft / 60000);
    const secs = Math.floor((timeleft / 1000) % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="pomodoro">
      <h1>POMODORO TIMER</h1>
      <h2>{mode}</h2>
      <div className="display">{formatTime()}</div>

      <div className="controls">
        <button onClick={start}>Start</button>
        <button onClick={pause}>Pause</button>
        <button onClick={reset}>Reset</button>
      </div>

      <footer className="footer">
  <p>
    Built by <strong>Aahaan Sethi</strong>
  </p>
</footer>

    </div>
  );
}

export default Pomodoro;
