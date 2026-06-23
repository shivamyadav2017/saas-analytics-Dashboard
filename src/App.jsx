import { Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard";
import Analytics from "./Pages/Analytics";
import Settings from "./Pages/Settings";

function App(){
  return (
    
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}
export default App;