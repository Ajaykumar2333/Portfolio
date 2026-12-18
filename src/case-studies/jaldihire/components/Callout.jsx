// A gold pulsing label that appears over a Shot. x and y are positions inside the screenshot.
export default function Callout({ x, y, delay = "1.2s", children }) {
  return <div className="jhd-co rv" style={{ left: x, top: y, "--d": delay }}><b>{children}</b></div>;
}
