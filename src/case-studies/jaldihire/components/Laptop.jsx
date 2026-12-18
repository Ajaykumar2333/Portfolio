import "./scene.css";

// A laptop frame. Put a <Shot bare .../> or <Clip bare .../> inside it.
export default function Laptop({ children }) {
  return (
    <div className="jhd-laptop rv" style={{ "--d": ".4s" }}>
      <div className="jhd-lap-screen">{children}</div>
      <div className="jhd-lap-base" />
    </div>
  );
}
