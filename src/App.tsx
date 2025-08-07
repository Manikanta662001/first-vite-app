import "./App.css";
import { Box, Button, Divider, styled } from "@mui/material";
import { useThemeContext } from "./context/ThemeContext";

const CustomBox = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  padding: "20px",
  borderRadius: "8px",
}));
function App() {
  const { toggleTheme } = useThemeContext();
  return (
    <div className="App">
      <Button
        variant="outlined"
        onClick={toggleTheme}
        sx={{ color: "primary.main" }}
      >
        Toggle Theme
      </Button>
      <Divider variant="middle" />
      <CustomBox>Box Compo</CustomBox>
    </div>
  );
}

export default App;
