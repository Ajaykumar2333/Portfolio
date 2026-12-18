import "./frame.css";

// The laptop, drawn in code. Put a <ScrollShot /> or <Prototype /> inside it.
// left / top / width are positions on the 1440x900 canvas.
export default function Macbook({ children, left = 374, top = 62, width = 936 }) {
  return (
    <div className="jhd-mb" style={{ left, top, width }}>
      <div className="jhd-mb-lid">
        <div className="jhd-mb-cam" />
        <div className="jhd-mb-screen">{children}</div>
      </div>
      <div className="jhd-mb-base"><i /></div>
    </div>
  );
}
