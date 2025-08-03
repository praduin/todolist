import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
// ✅ Import your own styles
import "bootstrap/dist/css/bootstrap.min.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
