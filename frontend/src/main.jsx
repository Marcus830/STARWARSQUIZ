import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// React Router imports
import { BrowserRouter, Routes, Route } from "react-router-dom";
// Page imports
import Home from "./pages/Home.tsx";
import QuizPage from "./pages/QuizPage.tsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<QuizPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
