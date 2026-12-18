import Note from "../components/Note";
import "./brief.css";

const ASKS = [
  "Redesign the complete JaldiHire process.",
  "Make every part simple and easy to use.",
  "Design the dashboards the product needs.",
];
const FLOW = [
  "A recruiter fills in the applicant",
  "An advisor reviews it",
  "The resource manager receives it",
];

export default function S09Brief() {
  return (
    <div className="jhd-brief">
      <div>
        <h2 className="jhd-h2">The requirement I got</h2>
        <ul className="jhd-asks">
          {ASKS.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </div>
      <div className="jhd-stood">
        <h3>Where it stood</h3>
        <p>The developers had built the forms and this flow.</p>
        <ol className="jhd-chain">
          {FLOW.map((f) => <li key={f}>{f}</li>)}
        </ol>
      </div>
      <Note style={{ left: "8vw", bottom: "72px" }}>In my words: my manager wanted the whole process simple and easy to use.</Note>
    </div>
  );
}
