import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import { setWorkerUrl } from "maplibre-gl";

// maplibre-gl 6 loads its worker as a separate file; the build script copies it beside index.html.
setWorkerUrl("/labs/apv/maplibre-gl-worker.mjs");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
