import Backdrop from "../components/Backdrop";
import Character from "../components/Character";
import Note from "../components/Note";
import Stage from "../components/Stage";

// TODO: replace these with the recruitment problems you confirm.
const POINTS = [
  ["Long forms", "People lost focus halfway through filling them."],
  ["Slow search", "Finding the right job or applicant took too long."],
  ["Seven panels to keep consistent", "Every role had to feel like one product."],
];

export default function S04Problem() {
  return (
    <>
      <Backdrop tone="purple" />
      <Stage>
        <Character pose="stressed" />
        <Note delay=".9s" style={{ left: 30, top: 180 }}>Internal testing showed the forms were too long.</Note>
        <Note delay="2.2s" style={{ left: 30, top: 340 }}>And finding things was hard.</Note>
        <h2 className="jhd-h2" style={{ position: "absolute", left: 420, top: 160, fontSize: 48 }}>Where we started</h2>
        <ul className="jhd-stmts" style={{ position: "absolute", left: 420, top: 260, width: 1100 }}>
          {POINTS.map(([title, line]) => (
            <li key={title}><b>{title}</b><span>{line}</span></li>
          ))}
        </ul>
      </Stage>
    </>
  );
}