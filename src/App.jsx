import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Tours from "./components/pages/Tours/Tours";
import OneTour from "./components/pages/OneTour/OneTour";
import NotFound from "./components/pages/NotFound/NotFound"

const App = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/tours" replace />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/tours/:id" element={<OneTour />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  );
}

export default App;