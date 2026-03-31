import { useEffect, useState } from "react";
import "../styles/AdminActivities.css";

function AdminActivities(){

  const [data, setData] = useState([]);

  const loadData = () => {
    const stored =
      JSON.parse(localStorage.getItem("activitiesJoined")) || [];
    setData(stored);
  };

  useEffect(()=>{
    loadData();
  },[]);

  // ✅ APPROVE
  const handleApprove = (id) => {

    let updated =
      JSON.parse(localStorage.getItem("activitiesJoined")) || [];

    updated = updated.map((item) =>
      item.id === id
        ? { ...item, status: "approved" }
        : item
    );

    localStorage.setItem(
      "activitiesJoined",
      JSON.stringify(updated)
    );

    loadData();
  };

  // ❌ DELETE
  const handleDelete = (id) => {

    let updated =
      JSON.parse(localStorage.getItem("activitiesJoined")) || [];

    updated = updated.filter((item)=> item.id !== id);

    localStorage.setItem(
      "activitiesJoined",
      JSON.stringify(updated)
    );

    loadData();
  };

  return(

    <div className="admin-activities-page">

      <h2 className="admin-title">Activity Requests</h2>

      {data.length === 0 ? (
        <p className="no-data">No requests found</p>
      ) : (

        <div className="card-container">

          {data.map((item)=>(
            <div className="activity-card-admin" key={item.id}>

              <h3>{item.name}</h3>

              <p><strong>User:</strong> {item.userEmail}</p>

              <p className={
                item.status === "approved"
                  ? "status approved"
                  : "status pending"
              }>
                {item.status === "approved"
                  ? "✔ Approved"
                  : "⏳ Pending"}
              </p>

              <div className="card-actions">

                {item.status === "pending" && (
                  <button
                    className="approve-btn"
                    onClick={()=>handleApprove(item.id)}
                  >
                    Approve
                  </button>
                )}

                <button
                  className="delete-btn"
                  onClick={()=>handleDelete(item.id)}
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>

      )}

    </div>
  );
}

export default AdminActivities;