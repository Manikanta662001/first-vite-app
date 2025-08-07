import { CssBaseline } from "@mui/material";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { createContext, useContext, useMemo, useState } from "react";
import { getTheme } from "../theme";

const ThemeContext = createContext({
  mode: "light" as "light" | "dark",
  toggleTheme: () => {},
});

export const useThemeContext = () => useContext(ThemeContext);

export const ThemeProviderContext = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const theme = useMemo(() => getTheme(mode), [mode]);
  const toggleTheme = () =>
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  const allValues = { mode, toggleTheme };
  return (
    <ThemeContext.Provider value={allValues}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
