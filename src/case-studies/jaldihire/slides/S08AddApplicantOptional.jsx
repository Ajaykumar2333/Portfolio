import Backdrop from "../components/Backdrop";
import Character from "../components/Character";
import Laptop from "../components/Laptop";
import Note from "../components/Note";
import Prototype from "../components/Prototype";
import Stage from "../components/Stage";

// Needs a "presenting" pose: public/jaldihire-app/bitmoji/ajay-presenting.png
export default function S08AddApplicantOptional() {
  return (
    <>
      <Backdrop tone="blue" />
      <Stage>
        <div className="jhd-sc-head">
          <h2 className="jhd-h2">Everything else waits in optional tiles</h2>
          <p className="jhd-sc-sub">Skip &amp; next when a section is empty, Save &amp; next once you type.</p>
        </div>
        <Laptop><Prototype src="add-applicant.html" title="Add Applicant prototype" /></Laptop>
        <Character pose="presenting" />
        <Note delay=".9s" style={{ left: 30, top: 160 }}>Open only what you have.</Note>
        <Note delay="2.2s" style={{ left: 1340, top: 330 }}>This is my real prototype. Click inside and try it.</Note>
      </Stage>
    </>
  );
}