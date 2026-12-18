import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./layouts/Navbar";
import Home from "./pages/Home";
import WorkPage from "./pages/WorkPage";
import TrainexDetail from "./pages/TrainexDetail";
import JaldihireDetail from "./pages/JaldihireDetail";
import VoydDetail from "./pages/VoydDetail";
import BigLeapDetail from "./pages/BigLeapDetail";
import PropertyInspectionDetail from "./pages/PropertyInspectionDetail";
import JaldihireDeck from "./case-studies/jaldihire";
import JaldihireAppDetail from "./pages/JaldihireAppDetail";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/trainex" element={<TrainexDetail />} />
        <Route path="/jaldihire" element={<JaldihireDetail />} />
        <Route path="/voyd" element={<VoydDetail />} />
        <Route path="/bigleap" element={<BigLeapDetail />} />
        <Route path="/property-inspection" element={<PropertyInspectionDetail />} />
        {/* While the case study is being written, /jaldihire-app shows "Coming soon".
            The finished slide deck is kept, untouched, at /jaldihire-app-deck.
            When ready: point /jaldihire-app at <JaldihireDeck /> and delete the coming-soon route. */}
        <Route path="/jaldihire-app" element={<JaldihireAppDetail />} />
        <Route path="/jaldihire-app-deck" element={<JaldihireDeck />} />
      </Routes>
    </Router>
  );
}

export default App;