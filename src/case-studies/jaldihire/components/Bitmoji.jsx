import { useState } from "react";

// Small round avatar. File: public/jaldihire-app/bitmoji/ajay-<pose>.png
// A missing file falls back to an emoji, so the deck always renders.
const EMOJI = { happy: "🙂", stressed: "😰", pointing: "😎", thinking: "🤔", celebrating: "🥳", shocked: "😮" };
const FILE = { pointing: "pointing-down" };

export default function Bitmoji({ pose = "happy", size = "sm" }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={`jhd-bm ${size}`}>
      {ok ? <img src={`/jaldihire-app/bitmoji/ajay-${FILE[pose] || pose}.png`} alt="" onError={() => setOk(false)} /> : <span>{EMOJI[pose]}</span>}
    </div>
  );
}