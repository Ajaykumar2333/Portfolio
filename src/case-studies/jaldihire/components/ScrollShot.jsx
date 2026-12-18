import { useRef, useState } from "react";
import "./frame.css";
import "./story.css";

// A tall screenshot that scrolls from top to bottom once, inside the laptop screen.
// File: public/jaldihire-app/shots/<src>. Export the FULL form, not clipped.
export default function ScrollShot({ src, label = "", delay = "2.6s", duration = "11s" }) {
  const box = useRef(null);
  const [dist, setDist] = useState(0);
  const [ok, setOk] = useState(true);
  const measure = (e) => setDist(Math.max(0, e.currentTarget.clientHeight - box.current.clientHeight));
  return (
    <div className="jhd-sscroll" ref={box}>
      {ok ? (
        <img src={`/jaldihire-app/shots/${src}`} alt={label} onLoad={measure} onError={() => setOk(false)}
          style={{ "--dist": `${dist}px`, "--dur": duration, "--del": delay }} />
      ) : (
        <div className="jhd-shot-ph">Add public/jaldihire-app/shots/{src}</div>
      )}
    </div>
  );
}
