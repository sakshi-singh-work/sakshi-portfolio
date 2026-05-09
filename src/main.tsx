import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./context/ThemeContext";
import { ExperienceDurationProvider } from "./context/ExperienceDurationContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <ExperienceDurationProvider>
        <App />
      </ExperienceDurationProvider>
    </ThemeProvider>
  </StrictMode>
);
