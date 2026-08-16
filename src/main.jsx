import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/global.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import "./i18n";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
);

const initialLoader = document.getElementById("initial-loader");
if (initialLoader) {
  initialLoader.classList.add("fade-out");
  setTimeout(() => initialLoader.remove(), 300);
}