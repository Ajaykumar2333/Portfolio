// The yellow sticky note. Override position per slide with the style prop.
export default function Note({ children, delay = ".9s", style }) {
  return <p className="jhd-note rv" style={{ "--d": delay, ...style }}>{children}</p>;
}