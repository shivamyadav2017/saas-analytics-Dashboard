import { FaBell, FaUserCircle } from "react-icons/fa";
function Navbar({ darkMode, setDarkMode }) {
  return (
    <div
      style={{
        backgroundColor: darkMode ? "#1e1e1e" : "white",
        height: "70px",
        padding: "20px",
        display:"flex",
        borderRadius: "8px",
        alignItems: "center",
        marginLeft: "20px",
        marginRight: "20px",
        justifyContent: "space-between",
      }}
    >
      <div>
        <h2 style={{color: darkMode ? "white" : "black"}}>Dashboard Overview</h2>
        <p
          style={{
            color: "gray",
            margin: 0,
            fontSize: "14px",
          }}
        >
          Welcome back, Admin
        </p>
        </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          fontSize: "24px",
          color: darkMode ? "white" : "#8b440edf",
        }}
      >
        <button
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
        <FaBell />
        <FaUserCircle />
      </div>
    </div>
  );
}

export default Navbar;