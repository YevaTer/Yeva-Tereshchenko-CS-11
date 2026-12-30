import { useEffect, useState } from "react";
import AddTimerForm from "./components/AddTimerForm/AddTimerForm";
import TimerBox from "./components/TimerBox/TimerBox";
import "./App.css";

export default function App() {
  const [timers, setTimers] = useState([]);

  useEffect(() => {
    const id = setInterval(() => {
      setTimers((prev) =>
        prev.map((t) => {
          if (!t.isRunning || t.remainingSeconds <= 0) return t;
          const next = Math.max(0, t.remainingSeconds - 1);
          return { ...t, remainingSeconds: next, isRunning: next > 0 };
        })
      );
    }, 1000);
    return () => clearInterval(id);
  }, []);

  function handleCreate({ title, totalSeconds }) {
    setTimers((prev) => [
      {
        id: Date.now() + Math.random(),
        title,
        totalSeconds,
        remainingSeconds: totalSeconds,
        isRunning: true,
      },
      ...prev,
    ]);
  }

  function handleToggle(id) {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id && t.remainingSeconds > 0
          ? { ...t, isRunning: !t.isRunning }
          : t
      )
    );
  }

  function handleEdit(id, patch) {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...patch, isRunning: true } : t
      )
    );
  }

  function handleDelete(id) {
    setTimers((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="page">
      <AddTimerForm onCreate={handleCreate} />

      <div className="timers-stack">
        {timers.map((timer) => (
          <TimerBox
            key={timer.id}
            timer={timer}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}