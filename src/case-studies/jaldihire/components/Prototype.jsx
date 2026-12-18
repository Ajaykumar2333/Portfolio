import { useEffect, useRef, useState } from "react";
import "./scene.css";

// Your real HTML prototype, scaled to fit. Put the file in public/jaldihire-app/prototype/<src>.
export default function Prototype({ src, title = "Prototype", w = 1440, h = 900 }) {
  const box = useRef(null);
  const [k, setK] = useState(0.6);
  useEffect(() => {
    const el = box.current;
    const fit = () => setK(el.clientWidth / w);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div className="jhd-proto" ref={box} style={{ aspectRatio: `${w} / ${h}` }}>
      <iframe title={title} src={`/jaldihire-app/prototype/${src}`} style={{ width: w, height: h, transform: `scale(${k})` }} />
    </div>
  );
}
