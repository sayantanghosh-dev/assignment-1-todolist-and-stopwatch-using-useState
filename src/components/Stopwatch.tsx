import { useState } from "react";

const App = () => {
 
  const [time, setTime] = useState<number>(() => {
    const savedTime = localStorage.getItem("time");
    return savedTime ? Number(savedTime) : 0;
  });

  const [laps, setLaps] = useState<number[]>(() => {
    const savedLaps = localStorage.getItem("laps");
    return savedLaps ? JSON.parse(savedLaps) : [];
  });

  const [intervalId, setIntervalId] = useState<number | null>(null);

  const handleStartPause = () => {
    // Pause
    if (intervalId) {
      clearInterval(intervalId);
      setIntervalId(null);
      return;
    }

    // Start
    const id = window.setInterval(() => {
      setTime((prev) => {
        const updatedTime = prev + 1;

        localStorage.setItem("time", String(updatedTime));

        return updatedTime;
      });
    }, 1000);

    setIntervalId(id);
  };

  const handleLap = () => {
    
    const updatedLaps = [...laps, time];

    setLaps(updatedLaps);

    localStorage.setItem("laps", JSON.stringify(updatedLaps));
  };

  const handleReset = () => {
    if (intervalId) {
      clearInterval(intervalId);
    }

    setIntervalId(null);
    setTime(0);
    setLaps([]);

    localStorage.removeItem("time");
    localStorage.removeItem("laps");
  };

  

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;

    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen flex justify-center items-center w-full h-32">
      <div className="w-[450px] bg-white p-6 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-5">Stopwatch ⏳</h1>

        <h2 className="text-6xl font-bold text-center mb-3">
         
          {formatTime(time)}
        </h2>

        <p className="text-center mb-5">
          {intervalId ? "Running..." : "Paused"}
        </p>

        <div className="flex gap-2 justify-center mb-4">
          <button
            onClick={handleStartPause}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            {intervalId ? "Pause" : "Start"}
          </button>

          <button
            onClick={handleLap}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Lap
          </button>

          <button
            onClick={handleReset}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Reset
          </button>
        </div>

        <div>
          <h3 className="font-bold text-xl mb-2">Lap Records</h3>

          {laps.length === 0 ? (
            <p>No laps recorded</p>
          ) : (
            <ul className="space-y-2">
              {laps.map((lap, index) => (
                <li key={index} className="border p-2 rounded">
                  Lap {index + 1} : {formatTime(lap)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;