import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/EventDetails.css";

function EventDetails(){

  const { id } = useParams();

  const [event,setEvent] = useState(null);

  useEffect(()=>{

    const storedEvents =
      JSON.parse(localStorage.getItem("events")) || [];

    const foundEvent =
      storedEvents.find((e)=>e.id === parseInt(id));

    setEvent(foundEvent);

  },[id]);

  if(!event){
    return <h2 style={{textAlign:"center",color:"white"}}>Event Not Found</h2>
  }

  return(

    <div className="event-details-page">

      <div className="event-details-card">

        <h1 className="event-title">{event.title}</h1>

        <div className="event-meta">

          <p><span>Date:</span> {event.date}</p>

          {event.time && (
            <p><span>Time:</span> {event.time}</p>
          )}

          <p><span>Venue:</span> {event.venue}</p>

        </div>

        <div className="event-description">
          <p>{event.description}</p>
        </div>

        <Link to={`/event-register/${event.id}`}>
          <button className="register-btn">
            Register for Event
          </button>
        </Link>

      </div>

    </div>
  )
}

export default EventDetails;