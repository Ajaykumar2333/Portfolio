import { useEffect, useRef, useState } from "react";
import "./frame.css";

// A full-bleed photo plus a fixed 1440x900 canvas, scaled to fit any screen.
// Photo file: public/jaldihire-app/bg/<photo>.jpg  (export it from Figma already darkened)
export default function Scene({ photo = "bg-office", children }) {
  const wrap = useRef(null);
  const [k, setK] = useState(0.6);
  useEffect(() => {
    const el = wrap.current;
    const fit = () => setK(Math.min(el.clientWidth / 1440, el.clientHeight / 900));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <>
      <div className="jhd-photo" style={{ backgroundImage: `url(/jaldihire-app/bg/${photo}.jpg)` }} />
      <div className="jhd-canvas-wrap" ref={wrap}>
        <div className="jhd-canvas" style={{ transform: `scale(${k})` }}>{children}</div>
      </div>
    </>
  );
}
