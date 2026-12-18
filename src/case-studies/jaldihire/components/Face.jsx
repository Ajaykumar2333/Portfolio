import { useState } from "react";
import "./frame.css";

// The small round face at the bottom-left. File: public/jaldihire-app/faces/face-<pose>.png
export default function Face({ pose }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <div className="jhd-face rv" style={{ "--d": ".5s" }}>
      <img src={`/jaldihire-app/faces/face-${pose}.png`} alt="" onError={() => setOk(false)} />
    </div>
  );
}
