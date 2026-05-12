import { BrowserRouter, Routes, Route } from "react-router-dom";
import Tours from "./components/pages/Tours/Tours";
import OneTour from "./components/pages/OneTour/OneTour";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/tours" element={<Tours />} />
        <Route path="/tours/:id" element={<OneTour />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;