import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (

    <div className="dashboard-page">

      {/* HEADER */}
      <div className="dashboard-header">

        <h1>Welcome {user ? user.name : "Student"} 👋</h1>

        <p>MES College Marampally - Smart Campus Event Hub</p>

      </div>


      {/* DASHBOARD CARDS */}

      <div className="dashboard-cards">

        <Link to="/events" className="dashboard-card">
          <h2>Events</h2>
          <p>Explore upcoming college events and participate.</p>
        </Link>

        <Link to="/activities" className="dashboard-card">
          <h2>Activities</h2>
          <p>Discover student clubs and campus activities.</p>
        </Link>

        <Link to="/admin-activities" className="dashboard-card">
  <h2>Activity Requests</h2>
  <p>Approve or manage student activity joins</p>
</Link>

        <Link to="/" className="dashboard-card">
          <h2>Campus Updates</h2>
          <p>View latest announcements and campus highlights.</p>
        </Link>


      </div>


      {/* CAMPUS HIGHLIGHTS */}

      <div className="dashboard-highlights">

        <h2>Campus Highlights</h2>

        <div className="highlight-container">

          <div className="highlight-card">
            <h3>Tech Fest 2026</h3>
            <p>Annual technology festival featuring coding contests and innovation challenges.</p>
          </div>

          <div className="highlight-card">
            <h3>Cultural Fest</h3>
            <p>A celebration of music, dance, and artistic talent by students.</p>
          </div>

          <div className="highlight-card">
            <h3>Sports Meet</h3>
            <p>Inter-department competitions including football, cricket and athletics.</p>
          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;