import { useEffect, useState } from "react";
import "../styles/MyEvents.css";

function MyEvents() {

  const [myEvents, setMyEvents] = useState([]);

  const loadEvents = () => {
    const user =
      JSON.parse(localStorage.getItem("user"));

    const registrations =
      JSON.parse(localStorage.getItem("registrations")) || [];

    const filteredEvents = registrations.filter(
      (event) => event.userEmail === (user?.email || "guest")
    );

    setMyEvents(filteredEvents);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // ✅ CANCEL FUNCTION
  const handleCancel = (id) => {

    let registrations =
      JSON.parse(localStorage.getItem("registrations")) || [];

    registrations = registrations.filter(
      (event) => event.id !== id
    );

    localStorage.setItem(
      "registrations",
      JSON.stringify(registrations)
    );

    alert("Registration Cancelled");

    loadEvents(); // refresh UI
  };

  return (

    <div className="my-events-page">

      <h2>My Registered Events</h2>

      {myEvents.length === 0 ? (
        <p className="no-events">No registered events found</p>
      ) : (

        <div className="my-events-container">

          {myEvents.map((event) => (

            <div key={event.id} className="my-event-card">

              <h3>{event.title}</h3>

              <p><strong>Date:</strong> {event.date}</p>

              <p><strong>Venue:</strong> {event.venue}</p>

              <button
                className="cancel-btn"
                onClick={() => handleCancel(event.id)}
              >
                Cancel Registration
              </button>

            </div>

          ))}

        </div>

      )}

    </div>

  );
}

export default MyEvents;