import { useState } from "react";
import "./story.css";

// A screenshot. Files live in public/jaldihire-app/shots/<src>.
// A missing file shows a dashed placeholder with the file name to add.
// pan = slowly scrolls a tall screenshot. bare = no browser bar (use inside a Laptop).
export default function Shot({ src, label = "", pan = false, bare = false, children }) {
  const [ok, setOk] = useState(true);
  return (
    <figure className={`jhd-shot${bare ? " bare" : ""}`}>
      {!bare && <div className="jhd-shot-bar"><i /><i /><i /></div>}
      <div className="jhd-shot-body">
        {ok ? (
          <img className={pan ? "pan" : ""} src={`/jaldihire-app/shots/${src}`} alt={label} onError={() => setOk(false)} />
        ) : (
          <div className="jhd-shot-ph">Add public/jaldihire-app/shots/{src}</div>
        )}
        {children}
      </div>
    </figure>
  );
}