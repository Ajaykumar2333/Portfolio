import Backdrop from "../components/Backdrop";
import Callout from "../components/Callout";
import Character from "../components/Character";
import Laptop from "../components/Laptop";
import Note from "../components/Note";
import Shot from "../components/Shot";
import Stage from "../components/Stage";

// Needs a "pointing-right" pose: public/jaldihire-app/bitmoji/ajay-pointing-right.png
// Move the callouts by changing x and y (percent of the screenshot).
export default function S07AddApplicantAfter() {
  return (
    <>
      <Backdrop tone="purple" />
      <Stage>
        <div className="jhd-sc-head">
          <h2 className="jhd-h2">Add Applicant: only the 10 essentials</h2>
          <p className="jhd-sc-sub">Grouped by question: who is this, what do they do, when can we reach them.</p>
        </div>
        <Laptop>
          <Shot bare src="new-add-applicant.png" label="The new Add Applicant form">
            <Callout x="9%" y="41%" delay="1.4s">Only the 10 essentials</Callout>
            <Callout x="62%" y="21%" delay="2.6s">Live preview fills as you type</Callout>
            <Callout x="21%" y="92%" delay="3.8s">Progress and Submit stay in view</Callout>
          </Shot>
        </Laptop>
        <Character pose="pointing-right" />
        <Note delay=".9s" style={{ left: 30, top: 160 }}>Same 10 required fields, a much shorter page.</Note>
        <Note delay="2.4s" style={{ left: 1340, top: 330 }}>A live preview builds the profile as you type.</Note>
      </Stage>
    </>
  );
}