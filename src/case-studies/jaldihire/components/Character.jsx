import { useState } from "react";
import "./scene.css";

// Ajay at the bottom-left of a scene. File: public/jaldihire-app/bitmoji/ajay-<pose>.png
// Poses so far: shocked, stressed, pointing-down. A pose whose file is missing is simply not shown.
export default function Character({ pose }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <div className="jhd-char rv" style={{ "--d": ".3s" }}>
      <img src={`/jaldihire-app/bitmoji/ajay-${pose}.png`} alt="" onError={() => setOk(false)} />
    </div>
  );
}