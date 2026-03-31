import { useEffect, useState } from "react";
import "../styles/AdminRegistrations.css";

function AdminRegistrations(){

  const [registrations, setRegistrations] = useState([]);

  // Load data
  const loadData = () => {
    const stored =
      JSON.parse(localStorage.getItem("registrations")) || [];

    setRegistrations(stored);
  };

  useEffect(()=>{
    loadData();
  },[]);

  //  DELETE FUNCTION
  const handleDelete = (id) => {

    let updated =
      JSON.parse(localStorage.getItem("registrations")) || [];

    updated = updated.filter((reg) => reg.id !== id);

    localStorage.setItem(
      "registrations",
      JSON.stringify(updated)
    );

    alert("Registration Deleted");

    loadData(); 
  };

  return(

    <div className="admin-page">

      <h2>All Event Registrations</h2>

      {registrations.length === 0 ? (
        <p>No registrations found</p>
      ) : (

        <table className="admin-table">

          <thead>
            <tr>
              <th>User Email</th>
              <th>Event</th>
              <th>Date</th>
              <th>Venue</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {registrations.map((reg)=>(
              <tr key={reg.id}>
                <td>{reg.userEmail}</td>
                <td>{reg.title}</td>
                <td>{reg.date}</td>
                <td>{reg.venue}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(reg.id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      )}

    </div>
  );
}

export default AdminRegistrations;