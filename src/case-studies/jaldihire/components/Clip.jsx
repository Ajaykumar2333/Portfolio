import { useState } from "react";
import "./story.css";

// A screen recording. Files live in public/jaldihire-app/video/<src>. bare = no browser bar.
export default function Clip({ src, label = "", bare = false }) {
  const [ok, setOk] = useState(true);
  return (
    <figure className={`jhd-shot${bare ? " bare" : ""}`}>
      {!bare && <div className="jhd-shot-bar"><i /><i /><i /></div>}
      <div className="jhd-shot-body">
        {ok ? (
          <video src={`/jaldihire-app/video/${src}`} aria-label={label} autoPlay muted loop playsInline onError={() => setOk(false)} />
        ) : (
          <div className="jhd-shot-ph">Add public/jaldihire-app/video/{src}</div>
        )}
      </div>
    </figure>
  );
}