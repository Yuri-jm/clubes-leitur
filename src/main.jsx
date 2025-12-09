import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { ClubesProvider } from "./context/ClubesContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ClubesProvider>
        <App />
      </ClubesProvider>
    </BrowserRouter>
  </React.StrictMode>
);
