import DashboardLayout from "../components/Layout/Dashboardlayout";

function Dashboard() {
  return (
    <DashboardLayout>
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2 style={{color:"black",marginebottom:"20px",
        }}>Settings</h2>

        <div>
          <input type="checkbox" />
          Email Notifications
        </div>

        <div>
          <input type="checkbox" />
          Weekly Reports
        </div>

        <div>
          <input type="checkbox" />
          Dark Mode
        </div>

        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
          }}
        >
          Save Settings
        </button>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;