import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { slides } from "./slides";
import "./deck.css";

// The deck engine. You should not need to edit this file again:
// add or reorder slides in ./slides/index.js
export default function JaldihireDeck() {
  const [i, setI] = useState(0);
  const touchX = useRef(null);
  const navigate = useNavigate();
  const n = slides.length;
  const go = useCallback((k) => setI(Math.max(0, Math.min(n - 1, k))), [n]);
  const summary = slides.findIndex((s) => s.id === "summary");

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(i + 1);
      else if (e.key === "ArrowLeft") go(i - 1);
      else if (e.key === "Escape") navigate("/work");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go, navigate]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const d = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <div
      className="jhd-deck"
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={onTouchEnd}
    >
      <header className="jhd-top">
        <Link to="/work">← All work</Link>
        <span>{slides[i].chapter}</span>
        {summary >= 0 && i !== summary ? (
          <button type="button" onClick={() => go(summary)}>Skip to summary</button>
        ) : <span />}
      </header>

      <div className="jhd-track" style={{ width: `${n * 100}vw`, transform: `translateX(-${i * 100}vw)` }}>
        {slides.map(({ id, Component }, k) => (
          <section
            key={id}
            className={`jhd-s${k === i ? " on" : ""}`}
            aria-hidden={k !== i}
            aria-label={`Slide ${k + 1} of ${n}`}
          >
            <Component active={k === i} />
          </section>
        ))}
      </div>

      <nav className="jhd-nav" aria-label="Slides">
        <span>{i + 1} / {n}</span>
        <button type="button" aria-label="Previous slide" onClick={() => go(i - 1)} disabled={i === 0}>‹</button>
        <button type="button" aria-label="Next slide" onClick={() => go(i + 1)} disabled={i === n - 1}>›</button>
      </nav>
      <div className="jhd-prog" style={{ width: `${((i + 1) / n) * 100}%` }} />
    </div>
  );
}