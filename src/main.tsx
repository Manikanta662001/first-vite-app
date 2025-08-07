import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ThemeProviderContext } from "./context/ThemeContext.tsx";

createRoot(document.getElementById("root")!).render(
  <>
    <ThemeProviderContext>
      <App />
    </ThemeProviderContext>
  </>
);
