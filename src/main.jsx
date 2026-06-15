import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { LangProvider } from "./context/LangContext.jsx";
import { ChestProvider } from "./context/ChestContext.jsx";
import { VisualProvider } from "./context/VisualContext.jsx";
import { SoundProvider } from "./context/SoundContext.jsx";
import { RosterProvider } from "./context/RosterContext.jsx";
import App from "./App.jsx";
import "./styles/theme.css";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LangProvider>
      <ThemeProvider>
        <VisualProvider>
          <SoundProvider>
            <RosterProvider>
              <ChestProvider>
                <App />
              </ChestProvider>
            </RosterProvider>
          </SoundProvider>
        </VisualProvider>
      </ThemeProvider>
    </LangProvider>
  </StrictMode>
);
