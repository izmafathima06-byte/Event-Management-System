import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/EventRegister.css";

function EventRegister(){

  const { id } = useParams();
  const navigate = useNavigate();

  const [event,setEvent] = useState(null);

  useEffect(()=>{

    const events =
      JSON.parse(localStorage.getItem("events")) || [];

    const foundEvent =
      events.find((e)=>e.id === parseInt(id));

    setEvent(foundEvent);

  },[id]);

  const handleRegister = ()=>{

    const user =
      JSON.parse(localStorage.getItem("user"));

    const registration = {
  id: Date.now(), 
  userEmail: user?.email || "guest",
  title: event.title,
  date: event.date,
  venue: event.venue
};

    let registrations =
      JSON.parse(localStorage.getItem("registrations")) || [];

    registrations.push(registration);

    localStorage.setItem(
      "registrations",
      JSON.stringify(registrations)
    );

    alert("Successfully Registered!");

    navigate("/my-events");
  }

  if(!event){
    return <h2 style={{textAlign:"center",color:"white"}}>Event Not Found</h2>
  }

  return(

    <div className="event-register-page">

      <div className="event-register-card">

        <h2>Confirm Event Registration</h2>

        <div className="event-info">

          <p><strong>Event:</strong> {event.title}</p>
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Venue:</strong> {event.venue}</p>

        </div>

        <div className="button-group">

          <button
            className="cancel-btn"
            onClick={()=>navigate(-1)}
          >
            Cancel
          </button>

          <button
            className="confirm-btn"
            onClick={handleRegister}
          >
            Confirm Registration
          </button>

        </div>

      </div>

    </div>
  )
}

export default EventRegister;