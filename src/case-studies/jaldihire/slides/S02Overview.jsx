// TODO: add team names here only if your manager and teammates are fine with it.
const FACTS = [
  ["Role", "UI/UX designer and frontend developer"],
  ["Team", "A dev team lead and senior developer, with the manager approving"],
  ["Timeline", "A 20-day redesign in November 2026"],
  ["Scope", "Two apps, six panels"],
  ["Status", "Frontend in build, recruiters already using it"],
];

export default function S02Overview() {
  return (
    <div className="jhd-ov">
      <p className="jhd-big">
        I redesigned the web application screen by screen, with simpler forms, clear progress and faster search,
        and built a design system to hold it together.
      </p>
      <dl className="jhd-facts">
        {FACTS.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
    </div>
  );
}