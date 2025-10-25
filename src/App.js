import React from "react";
import { Container, Typography, Box } from "@mui/material";
import ScriptForm from "./components/ScriptForm";
import LandingPage from "./Pages/LandingPage/LandingPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import WaitlistSuccessMessage from "./components/WaitlistSuccessMessage";

function App() {
  return (
    <BrowserRouter>
      <Container maxWidth="md">
        <Box>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/signup" element={<SignInCard />} />
            <Route path="/success" element={<WaitlistSuccessMessage />} />
          </Routes>
        </Box>
      </Container>
    </BrowserRouter>
  );
}

export default App;
