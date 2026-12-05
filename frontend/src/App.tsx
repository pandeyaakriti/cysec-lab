import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CaesarPage from "./pages/CeaserPage";
import RailFencePage from "./pages/RailFencePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<Home />} />
        <Route path="/caesar" element={<CaesarPage />} />
        <Route path="/rail-fence" element={<RailFencePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;