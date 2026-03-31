import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Events.css";

function Events() {

  const [events,setEvents] = useState([]);

  useEffect(()=>{

    const storedEvents =
      JSON.parse(localStorage.getItem("events")) || [];

    setEvents(storedEvents);

  },[]);

  return(

    <div className="events-page">

      <h1>College Events</h1>

      {events.length === 0 ? (
        <p style={{textAlign:"center"}}>No events available</p>
      ) : (

        <div className="events-container">

          {events.map((event)=>(
            <div key={event.id} className="event-card">

              <img src={event.image} alt={event.title} />

              <h3>{event.title}</h3>
              <p>{event.date}</p>

              <Link to={`/event/${event.id}`}>
                <button className="details-btn">
                  View Details
                </button>
              </Link>

            </div>
          ))}

        </div>

      )}

    </div>
  );
}

export default Events;