import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Translator from "./Translator";
import Generator from "./Generator";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/translator" element={<Translator />} />
        <Route path="/generator" element={<Generator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;