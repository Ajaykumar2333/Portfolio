import "./scene.css";

// Tinted background for a scene. tone: "purple" or "blue".
// Optional photo: public/jaldihire-app/bg/<name>.jpg (skipped if missing).
export default function Backdrop({ tone = "purple", name }) {
  return (
    <div className={`jhd-bg ${tone}`} aria-hidden="true">
      {name && <img src={`/jaldihire-app/bg/${name}.jpg`} alt="" onError={(e) => e.currentTarget.remove()} />}
    </div>
  );
}