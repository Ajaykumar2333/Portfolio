import { useRef } from "react";
import ProjectLink from "./ProjectLink";
import ProjectShot from "./ProjectShot";
import "./TiltCard.css";

const MAX_TILT = 10; // degrees

/**
 * 3D glass work card. The card tilts toward the mouse, a light follows the
 * cursor, and the screenshot floats in front of the card.
 * Touch screens and "reduce motion" users get a plain card (no tilt).
 */
const TiltCard = ({ project, style }) => {
  const sceneRef = useRef(null);
  const raf = useRef(0);

  const canTilt = (e) =>
    e.pointerType !== "touch" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMove = (e) => {
    if (!canTilt(e)) return;
    const el = sceneRef.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${((0.5 - y) * MAX_TILT * 2).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((x - 0.5) * MAX_TILT * 2).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    });
  };

  const handleEnter = (e) => {
    if (canTilt(e)) sceneRef.current.classList.add("is-active");
  };

  const handleLeave = () => {
    const el = sceneRef.current;
    cancelAnimationFrame(raf.current);
    el.classList.remove("is-active");
    ["--rx", "--ry", "--gx", "--gy"].forEach((p) => el.style.removeProperty(p));
  };

  return (
    <div
      ref={sceneRef}
      className="tilt-scene"
      style={style}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <ProjectLink project={project} className="tilt-card">
        <div className="tilt-shot">
          <div className="tilt-bar">
            <span /><span /><span />
            <em>{project.url}</em>
          </div>
          <div className="tilt-shot-wrap">
            <ProjectShot project={project} className="tilt-img" />
          </div>
        </div>

        <div className="tilt-body">
          <div className="tilt-head">
            <h3>{project.title}</h3>
            <span className="tilt-badge">{project.badge || "Case Study"}</span>
          </div>
          <p className="tilt-cat">{project.category}</p>
          <p className="tilt-desc">{project.desc}</p>
          <div className="tilt-foot">
            <div className="tilt-tags">
              {project.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <span className="tilt-cta">{project.cta || "View ↗"}</span>
          </div>
        </div>
      </ProjectLink>
    </div>
  );
};

export default TiltCard;