import { useEffect, useState } from "react";
import FlipCard from "./FlipCard";

export default function Timer() {

  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [bookName, setBookName] = useState("");

  useEffect(() => {

    let interval;

    if (running) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);

  }, [running]);

  const hours =
    String(Math.floor(seconds / 3600)).padStart(2, "0");

  const minutes =
    String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");

  const secs =
    String(seconds % 60).padStart(2, "0");

  const startTimer = () => {

    setRunning(true);

    if (!startTime) {
      setStartTime(new Date());
    }
  };

  const pauseTimer = () => {
    setRunning(false);
  };

  const resetTimer = () => {
    setRunning(false);
    setSeconds(0);
    setStartTime(null);
    setBookName("");
  };

  const saveSession = async () => {

  if (!bookName.trim()) {
    alert("Please enter book name");
    return;
  }

  const endTime = new Date();

  const payload = {
  date: new Date().toLocaleDateString(),
  startTime: startTime.toLocaleTimeString(),
  endTime: endTime.toLocaleTimeString(),

  duration: `${hours}:${minutes}:${secs}`,

  totalSeconds: seconds,

  book: bookName.trim(),
};

  console.log(payload);

  try {

    await fetch(
      "https://script.google.com/macros/s/AKfycbyPL4qhEb9v9rmiI2av_3TzYhc3R6jlnt30UtA3KEY4psglMEO55tFopCh7NaCvDfJPQg/exec",
      {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain",
        },
        body: JSON.stringify(payload),
      }
    );

    alert("Reading session saved!");

    setSeconds(0);
    setRunning(false);
    setStartTime(null);
    setBookName("");

  } catch (error) {

    console.error(error);

    alert("Failed to save");
  }
};
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white gap-10">

      <input
  type="text"
  placeholder="Enter Book Name"
  value={bookName}
  onChange={(e) => {
    console.log(e.target.value);
    setBookName(e.target.value);
  }}
  className="px-6 py-4 rounded-xl bg-zinc-900 border border-zinc-700 text-white w-96 outline-none"
/>

      <div className="flex gap-6 items-center">

        <FlipCard value={hours[0]} />
        <FlipCard value={hours[1]} />

        <div className="text-7xl font-bold">:</div>

        <FlipCard value={minutes[0]} />
        <FlipCard value={minutes[1]} />

        <div className="text-7xl font-bold">:</div>

        <FlipCard value={secs[0]} />
        <FlipCard value={secs[1]} />

      </div>

      <div className="flex gap-5">

        <button
          onClick={startTimer}
          className="px-8 py-4 rounded-xl bg-white text-black font-bold"
        >
          Start
        </button>

        <button
          onClick={pauseTimer}
          className="px-8 py-4 rounded-xl bg-zinc-800"
        >
          Pause
        </button>

        <button
          onClick={resetTimer}
          className="px-8 py-4 rounded-xl bg-red-600"
        >
          Reset
        </button>

        <button
          onClick={saveSession}
          className="px-8 py-4 rounded-xl bg-green-600"
        >
          Save
        </button>

      </div>

    </div>
  );
}
