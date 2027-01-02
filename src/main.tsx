import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { preloadRoute } from "./routes";
import { ThemeProvider } from "./providers";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "@fontsource/raleway/400.css";
import "@fontsource/raleway/500.css";
import "@fontsource/raleway/600.css";
import "@fontsource/raleway/700.css";
import "./index.css";

const render = () =>
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <BrowserRouter>
        <HelmetProvider>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </HelmetProvider>
      </BrowserRouter>
    </React.StrictMode>,
  );

// Render even if preloading fails; the page then loads its own data.
preloadRoute(window.location.pathname).then(render, render);
