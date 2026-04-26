import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { useMemo, useState, useEffect } from "react";
import { getTheme } from "./theme";

import Home from "./pages/Home";
import ItemDetail from "./pages/ItemDetail";

function App() {
  
  const [mode, setMode] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("theme", mode);
  }, [mode]);

  
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Router>
        <Routes>
          <Route path="/" element={<Home mode={mode} setMode={setMode} />} />
          <Route path="/product/:id" element={<ItemDetail />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;