import { createTheme } from "@mui/material";

// color design tokens export
export const colorTokens = {
  grey: {
    0: "#FFFFFF",
    10: "#F6F6F6",
    50: "#F0F0F0",
    100: "#E0E0E0",
    200: "#C2C2C2",
    300: "#A3A3A3",
    400: "#858585",
    500: "#666666",
    600: "#4D4D4D",
    700: "#333333",
    800: "#1A1A1A",
    900: "#0A0A0A",
    1000: "#000000",
  },
  primary: {
    50: "#E6FBFF",
    100: "#CCF7FE",
    200: "#90caf9",
    300: "#64b5f6",
    400: "#42a5f5",
    500: "#2196f3",
    600: "#1e88e5",
    700: "#1976d2",
    800: "#00353F",
    900: "#001519",
  },
};

export const getTheme = (mode: "light" | "dark") => {
  return createTheme({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            primary: {
              main: colorTokens.primary[500],
              light: colorTokens.primary[300],
              dark: colorTokens.primary[700],
            },
            background: {
              default: colorTokens.grey[0],
              paper: colorTokens.grey[10],
            },
            text: {
              primary: colorTokens.grey[900],
              secondary: colorTokens.grey[600],
              disabled: colorTokens.grey[400],
            },
            divider: colorTokens.grey[200],
          }
        : {
            primary: {
              main: colorTokens.primary[400],
              light: colorTokens.primary[200],
              dark: colorTokens.primary[700],
            },
            background: {
              default: colorTokens.grey[900],
              paper: colorTokens.grey[800],
            },
            text: {
              primary: colorTokens.grey[0],
              secondary: colorTokens.grey[500],
              disabled: colorTokens.grey[700],
            },
            divider: colorTokens.grey[700],
          }),
    },
    // to override default MUI styles
    components: {
      MuiDivider: {
        styleOverrides: {
          root: {
            borderWidth: "1px",
          },
        },
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      fontSize: 12,
    },
  });
};
