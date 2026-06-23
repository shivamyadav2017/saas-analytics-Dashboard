import { resolvePath } from "react-router-dom";
import DashboardLayout from "../components/Layout/Dashboardlayout";
import StatCard from "../components/StatCard";
import { stats } from "../Data/Dashboarddata";
import RevenueChart from "../components/Charts/RevenueChart";

function Dashboard() {
  return (
    <DashboardLayout>
      <div 
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        marginBottom: "20px",
      }}
      >
        {stats.map((item)=>(
        <StatCard 
          title={item.title}
          value={item.value}
          trend={item.trend}
        />
        ))}
        
      </div>

      <div style={{
        backgroundColor:"white",
        padding:"20px",
        borderRadius:"10px",
        boxShadow: "0 12px 30px rgba(94, 42, 3, 0.69)"
      }}>
        <h2 style={{color:"black"}}>Revenue Analysis</h2>
        <RevenueChart />
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;