import Face from "../components/Face";
import Macbook from "../components/Macbook";
import Note from "../components/Note";
import Scene from "../components/Scene";
import ScrollShot from "../components/ScrollShot";

// TODO: recount the sections and inputs on the old form before publishing.
const NOTE = { left: 24, top: "auto", maxWidth: 320 };

export default function S06AddApplicantBefore() {
  return (
    <Scene photo="bg-office">
      <Macbook>
        <ScrollShot src="old-add-applicant.png" label="The old Add Applicant form" />
      </Macbook>
      <Face pose="shocked" />
      <Note delay="2s" style={{ ...NOTE, bottom: 176 }}>This was the old Add Applicant form: 10 sections on one page.</Note>
      <Note delay="5s" style={{ ...NOTE, bottom: 330 }}>About 60 inputs, and only 10 are required.</Note>
    </Scene>
  );
}