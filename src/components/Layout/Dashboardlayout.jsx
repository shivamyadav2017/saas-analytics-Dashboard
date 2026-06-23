import Slidebar from "../Slidebar";
import Navbar from "../navbar";
import { useState } from "react";

function DashboardLayout({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <div style={{ display: "flex" }}>
      <Slidebar darkMode={darkMode}/>

      <div style={{ flex: 1 }}>
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <div style={{ padding: "20px" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;