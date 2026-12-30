import { useState } from "react";
import { formatTime, splitSeconds } from "../../utils/formatTime";
import "./TimerBox.css";

export default function TimerBox({ timer, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const initial = splitSeconds(timer.totalSeconds);
  const [title, setTitle] = useState(timer.title);
  const [hours, setHours] = useState(initial.hours);
  const [minutes, setMinutes] = useState(initial.minutes);
  const [seconds, setSeconds] = useState(initial.seconds);

  const elapsed = timer.totalSeconds - timer.remainingSeconds;
  const progress =
    timer.totalSeconds > 0
      ? Math.min(100, Math.max(0, (elapsed / timer.totalSeconds) * 100))
      : 0;
  const isDone = timer.remainingSeconds === 0;

  function openEdit() {
    const parts = splitSeconds(timer.remainingSeconds || timer.totalSeconds);
    setTitle(timer.title);
    setHours(parts.hours);
    setMinutes(parts.minutes);
    setSeconds(parts.seconds);
    setIsEditing(true);
  }

  function saveEdit(e) {
    e.preventDefault();
    const nextSeconds =
      Math.max(0, Number(hours) || 0) * 3600 +
      Math.max(0, Number(minutes) || 0) * 60 +
      Math.max(0, Number(seconds) || 0);
    if (nextSeconds <= 0) return;

    onEdit(timer.id, {
      title: title.trim() || "Таймер",
      totalSeconds: nextSeconds,
      remainingSeconds: nextSeconds,
    });
    setIsEditing(false);
  }

  return (
    <div className="timer-box">
      <div className="timer-box__top">
        <div className="timer-box__clock">{formatTime(timer.remainingSeconds)}</div>

        <div className="timer-box__actions">
          <button
            type="button"
            className="circle-btn circle-btn--teal"
            onClick={() => onToggle(timer.id)}
            disabled={isDone}
          >
            {isDone ? "Готово" : timer.isRunning ? "Пауза" : "Далі"}
          </button>
          <button
            type="button"
            className="circle-btn circle-btn--blue"
            onClick={openEdit}
          >
            Змінити
          </button>
          <button
            type="button"
            className="circle-btn circle-btn--gray"
            onClick={() => onDelete(timer.id)}
          >
            Видалити
          </button>
        </div>
      </div>

      <div className="timer-box__label">
        <span>
          {timer.title} ({formatTime(timer.totalSeconds)})
        </span>
      </div>

      {isEditing && (
        <form className="timer-box__edit" onSubmit={saveEdit}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Назва"
          />
          <input
            type="number"
            min="0"
            max="99"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
          <input
            type="number"
            min="0"
            max="59"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          />
          <input
            type="number"
            min="0"
            max="59"
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
          />
          <button type="submit">Зберегти</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Скасувати
          </button>
        </form>
      )}

      <div className="timer-box__bar-wrap">
        <div
          className="timer-box__bar"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}