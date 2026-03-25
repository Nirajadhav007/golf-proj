import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/dashboard",
          {
            headers: {
              Authorization: token
            }
          }
        );

        setData(res.data);

      } catch {
        alert("Unauthorized access ❌");
        window.location.href = "/";
      }
    };

    fetchDashboard();
  }, []);

  if (!data) return <h3>Loading dashboard...</h3>;

  return (
    <div>
      <h2>User Dashboard</h2>

      <p>Status: {data.subscriptionStatus}</p>
      <p>Plan: {data.subscriptionType}</p>
      <p>Renewal Date: {data.renewalDate}</p>

      <h3>Scores</h3>

      {data.scores.length === 0 ? (
        <p>No scores yet</p>
      ) : (
        data.scores.map((score, index) => (
          <p key={index}>{score.score}</p>
        ))
      )}

      <br />

      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;