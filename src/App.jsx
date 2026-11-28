
import { useState } from "react";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import ClientDashboard from "./pages/ClientDashboard";
import FieldResponderDashboard from "./pages/FieldResponderDashboard";
import Incidents from "./pages/Incidents";
import Resources from "./pages/Resources";
import Responses from "./pages/Responses";

import { logoutUser } from "./services/auth";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const username = localStorage.getItem("username");

    return token && role ? { token, role, username } : null;
  });

  const [page, setPage] = useState("dashboard");

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setPage("dashboard");
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setPage("dashboard");
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const role = user.role?.toUpperCase();

  if (!["ADMIN", "CITIZEN", "FIELD_RESPONDER"].includes(role)) {
    return <div>Unsupported user role. Please contact administrator.</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>🚨 RescueConnect</h2>

        <div className="header-user">
          <span>
            {user.username} ({role})
          </span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        {role === "ADMIN" && (
          <>
            {page === "dashboard" && (
              <AdminDashboard
                user={user}
                onNavigate={setPage}
              />
            )}

            {page !== "dashboard" && (
              <>
                <button
                  className="back-button"
                  onClick={() => setPage("dashboard")}
                >
                  ← Back to Dashboard
                </button>

                {page === "incidents" && <Incidents />}
                {page === "resources" && <Resources />}
                {page === "responses" && <Responses />}
              </>
            )}
          </>
        )}

        {role === "CITIZEN" && (
          <ClientDashboard user={user} />
        )}

        {role === "FIELD_RESPONDER" && (
          <FieldResponderDashboard user={user} />
        )}
      </main>
    </div>
  );
}

export default App;
