import { Link } from "react-router-dom";
import { useEffect } from "react";
import "./WorkPage.css";
import "./JaldihireAppDetail.css";

// "Coming soon" page for the JaldiHire Web Application case study.
// The slide deck itself is untouched in src/case-studies/jaldihire and is
// still reachable at /jaldihire-app-deck while this page is live.
const JaldihireAppDetail = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="workpage jha-soon">
      <div className="section-wrap">
        <div className="workpage-header">
          <p className="section-eyebrow">Case Study</p>
          <span className="jha-soon-badge"><i /> Coming soon</span>
          <h1 className="workpage-title">JaldiHire Web Application</h1>
          <p className="workpage-sub">
            I'm still writing this one up: a screen-by-screen redesign of a recruitment SaaS platform.
            Happy to walk you through it live in an interview in the meantime.
          </p>
          <Link to="/work" className="work-viewall">← Back to all work</Link>
        </div>
      </div>
    </main>
  );
};

export default JaldihireAppDetail;