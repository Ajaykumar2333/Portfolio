import { useEffect, useRef, useState } from "react";
import "./scene.css";

// A fixed 1600x900 canvas, scaled to fit any screen. Place things inside it with pixel positions.
export default function Stage({ children }) {
  const wrap = useRef(null);
  const [k, setK] = useState(0.6);
  useEffect(() => {
    const el = wrap.current;
    const fit = () => setK(Math.min(el.clientWidth / 1600, el.clientHeight / 900));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="jhd-stage-wrap" ref={wrap}>
      <div className="jhd-stage" style={{ transform: `scale(${k})` }}>{children}</div>
    </div>
  );
}
