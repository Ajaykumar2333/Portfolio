// The order of the deck lives here. To add a slide: create a file in this folder,
// import it, and add one line below. The id "summary" is the "Skip to summary" target.
import S01Cover from "./S01Cover";
import S02Overview from "./S02Overview";
import S03Panels from "./S03Panels";
import S04Problem from "./S04Problem";
import S05Approach from "./S05Approach";
import S06AddApplicantBefore from "./S06AddApplicantBefore";
import S07AddApplicantAfter from "./S07AddApplicantAfter";
import S08AddApplicantOptional from "./S08AddApplicantOptional";
import S09Brief from "./S09Brief";

export const slides = [
    { id: "cover", chapter: "Introduction", Component: S01Cover },
    { id: "brief", chapter: "The brief", Component: S09Brief },
    { id: "summary", chapter: "Introduction", Component: S02Overview },
    { id: "panels", chapter: "The product", Component: S03Panels },
    { id: "problem", chapter: "The starting point", Component: S04Problem },
    { id: "approach", chapter: "The approach", Component: S05Approach },
    { id: "addapp-before", chapter: "Add Applicant", Component: S06AddApplicantBefore },
    { id: "addapp-after", chapter: "Add Applicant", Component: S07AddApplicantAfter },
    { id: "addapp-optional", chapter: "Add Applicant", Component: S08AddApplicantOptional },
];