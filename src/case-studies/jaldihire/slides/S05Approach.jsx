import Bitmoji from "../components/Bitmoji";
import Note from "../components/Note";

const STEPS = [
  ["Listened first", "I sat with 8 recruiters and designed the forms from their point of view."],
  ["Built the foundation", "A design system and components shared by all six panels."],
  ["Redesigned screen by screen", "Forms, tables and detail pages, in about 20 days."],
];

export default function S05Approach() {
  return (
    <div className="jhd-col">
      <h2 className="jhd-h2">How I worked</h2>
      <div className="jhd-trio">
        {STEPS.map(([title, line]) => (
          <div key={title}><b>{title}</b><span>{line}</span></div>
        ))}
      </div>
      <Bitmoji pose="pointing" size="sm" />
      <Note>Next: the screens, one decision at a time.</Note>
    </div>
  );
}