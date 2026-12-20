import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ConsentPage } from "./consent.tsx";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConsentPage />
  </StrictMode>,
);
