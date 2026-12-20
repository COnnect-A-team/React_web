import { BrowserRouter, Routes, Route } from "react-router-dom";
import ComponentPreviewPage from "./pages/ComponentPreviewPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<main className="blank-page" />} />
        <Route path="/dev/components" element={<ComponentPreviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}