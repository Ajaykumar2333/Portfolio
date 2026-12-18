import Bitmoji from "../components/Bitmoji";
import Note from "../components/Note";

// TODO: confirm the panel names and count. Edit the lists below.
const GROUPS = [
  { app: "Admin app", panels: [
    ["Super Admin", "Manages clients, vendors and master data"],
    ["Vendor", "Supplies applicants and runs a team"],
    ["Vendor Team", "Recruiters who add applicants and work on jobs"],
  ] },
  { app: "Client app", panels: [
    ["Client", "The hiring company"],
    ["Resource Manager", "Posts jobs and schedules interviews"],
    ["Panel Member", "Interviewers, who see only their own interviews"],
  ] },
];

export default function S03Panels() {
  return (
    <div className="jhd-col">
      <h2 className="jhd-h2">One platform, six kinds of users</h2>
      <div className="jhd-groups">
        {GROUPS.map((g) => (
          <div className="jhd-group" key={g.app}>
            <h3>{g.app}</h3>
            <ul>{g.panels.map(([name, line]) => (
              <li key={name}><b>{name}</b><span>{line}</span></li>
            ))}</ul>
          </div>
        ))}
      </div>
      <Bitmoji pose="thinking" size="sm" />
      <Note>Same product, very different needs.</Note>
    </div>
  );
}