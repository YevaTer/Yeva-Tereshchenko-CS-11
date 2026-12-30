import { useState } from "react";
import "./AddTimerForm.css";

function clamp(val, min, max) {
  const n = Number(val) || min;
  return Math.min(max, Math.max(min, n));
}

export default function AddTimerForm({ onCreate }) {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  function step(setter, delta, max) {
    setter((prev) => {
      const next = prev + delta;
      if (next < 0) return max;
      if (next > max) return 0;
      return next;
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const total = hours * 3600 + minutes * 60 + seconds;
    if (total <= 0) {
      setError("Вкажи час більше ніж 00:00:00");
      return;
    }
    setError("");
    onCreate({
      title: title.trim() || "Таймер",
      totalSeconds: total,
    });
    setHours(0);
    setMinutes(0);
    setSeconds(0);
    setTitle("");
  }

  return (
    <form className="add-modal" onSubmit={handleSubmit}>
      <div className="add-modal__head">
        <h2>Додати таймер</h2>
      </div>

      <div className="add-modal__body">
        <div className="hms-row">
          <div className="hms-col">
            <label>Години</label>
            <div className="hms-box">
              <button type="button" onClick={() => step(setHours, -1, 99)}>&lt;</button>
              <input
                type="number"
                min="0"
                max="99"
                value={String(hours).padStart(2, "0")}
                onChange={(e) => setHours(clamp(e.target.value, 0, 99))}
              />
              <button type="button" onClick={() => step(setHours, 1, 99)}>&gt;</button>
            </div>
          </div>

          <div className="hms-col">
            <label>Хвилини</label>
            <div className="hms-box">
              <button type="button" onClick={() => step(setMinutes, -1, 59)}>&lt;</button>
              <input
                type="number"
                min="0"
                max="59"
                value={String(minutes).padStart(2, "0")}
                onChange={(e) => setMinutes(clamp(e.target.value, 0, 59))}
              />
              <button type="button" onClick={() => step(setMinutes, 1, 59)}>&gt;</button>
            </div>
          </div>

          <div className="hms-col">
            <label>Секунди</label>
            <div className="hms-box">
              <button type="button" onClick={() => step(setSeconds, -1, 59)}>&lt;</button>
              <input
                type="number"
                min="0"
                max="59"
                value={String(seconds).padStart(2, "0")}
                onChange={(e) => setSeconds(clamp(e.target.value, 0, 59))}
              />
              <button type="button" onClick={() => step(setSeconds, 1, 59)}>&gt;</button>
            </div>
          </div>
        </div>

        <div className="title-row">
          <label htmlFor="timer-title">Назва</label>
          <input
            id="timer-title"
            type="text"
            placeholder="Таймер 1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {error && <p className="add-error">{error}</p>}
      </div>

      <div className="add-modal__foot">
        <button
          type="button"
          className="btn-cancel"
          onClick={() => {
            setHours(0);
            setMinutes(0);
            setSeconds(0);
            setTitle("");
            setError("");
          }}
        >
          Скасувати
        </button>
        <button type="submit" className="btn-start">
          Додати
        </button>
      </div>
    </form>
  );
}