import DashboardLayout from "../components/Layout/Dashboardlayout";
import RevenueChart from "../components/Charts/RevenueChart";
import UserChart from "../components/Charts/UserChart";

function Analytics() {
  return (
    <DashboardLayout>
      <div 
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
          boxShadow: "0 12px 30px rgba(94, 42, 3, 0.69)"
        }}
      >
        <h2 style={{color:"black"}}>Revenue Analytics</h2>
        <RevenueChart />
      </div>

      <div     
      style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
          boxShadow: "0 12px 30px rgba(94, 42, 3, 0.69)"
        }}
      >
        <h2 style={{color:"black"}}>User Growth Analytics</h2>
        <UserChart />
      </div>
    </DashboardLayout>
  );
}

export default Analytics;