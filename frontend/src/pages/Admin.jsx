import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/admin/stats",
          {
            headers: {
              Authorization: token
            }
          }
        );

        setStats(res.data);

      } catch {
        alert("Admin access failed ❌");
      }
    };

    fetchStats();
  }, []);

  if (!stats) return <h3>Loading admin dashboard...</h3>;

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <p>Total Users: {stats.totalUsers}</p>
      <p>Total Charities: {stats.totalCharities}</p>
      <p>Total Draws: {stats.totalDraws}</p>
      <p>Total Winners: {stats.totalWinners}</p>
    </div>
  );
}

export default Admin;