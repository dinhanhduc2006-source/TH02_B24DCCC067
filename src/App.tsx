import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Weather from "./components/Weather";
import Students from "./components/Students";
import News from "./components/News";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Header />
      <div style={{ padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<Weather />} />
          <Route path="/students" element={<Students />} />
          <Route path="/news" element={<News />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
