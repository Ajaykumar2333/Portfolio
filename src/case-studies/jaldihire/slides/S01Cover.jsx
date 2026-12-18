import Bitmoji from "../components/Bitmoji";

export default function S01Cover() {
  return (
    <div className="jhd-cover">
      <div className="rv" style={{ "--d": ".2s" }}><Bitmoji pose="happy" size="xl" /></div>
      <div>
        <span className="jhd-tag">UX CASE STUDY · WEB APPLICATION</span>
        <h1 className="jhd-h1">Redesigning the JaldiHire web application</h1>
        <p className="jhd-sub">…one platform, six panels, a lot of forms.</p>
        <p className="jhd-hint">Use your keyboard <kbd>→</kbd> to view the story</p>
      </div>
    </div>
  );
}