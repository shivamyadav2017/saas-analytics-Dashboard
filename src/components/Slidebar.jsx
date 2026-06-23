import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FaHome, FaChartBar, FaCog } from "react-icons/fa";
function Slidebar({darkMode}) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div
      style={{
        backgroundColor: darkMode ? "#121212" : "#794a26df",
        color: "white",
        width: isOpen ? "250px" : "80px",
        transition: "0.3s",
        height: "118vh",
        padding: "20px",
      }}
    >
      <button onClick={() => setIsOpen(!isOpen)}>☰</button>
      {isOpen && <h2>SaaS Dashboard</h2>}

        {isOpen && <ul   
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
        }}>
          <li>
            <NavLink to="/"
              style={({ isActive }) => ({
                color: isActive ? "yellow" : "white",
                fontWeight: isActive ? "bold" : "normal",
              })}
              >
                <FaHome style={{ marginRight: "10px" }}/> Dashboard</NavLink>
          </li>

          <li>
            <NavLink to="/analytics"
              style={({ isActive }) => ({
                color: isActive ? "yellow" : "white",
                fontWeight: isActive ? "bold" : "normal",
              })}
            >
              <FaChartBar style={{ marginRight: "26px" }}/> Analytics</NavLink>
          </li>

          <li>
            <NavLink to="/settings"
              style={({ isActive }) => ({
                color: isActive ? "yellow" : "white",
                fontWeight: isActive ? "bold" : "normal",
              })}
              >
                <FaCog style={{ marginRight: "33px" }}/> Settings</NavLink>
          </li>
        </ul>}
    </div>
  );
}

export default Slidebar;