import { useState, useEffect } from "react";
import "../styles/ManageEvents.css";

function ManageEvents() {

  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");

  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(storedEvents);
  }, []);

  const addEvent = (e) => {
    e.preventDefault();

    const newEvent = {
      id: Date.now(),
      title,
      date,
      venue,
      description: "Campus event organized at MES College.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865"
    };

    const updatedEvents = [...events, newEvent];

    setEvents(updatedEvents);
    localStorage.setItem("events", JSON.stringify(updatedEvents));

    setTitle("");
    setDate("");
    setVenue("");
  };

  const deleteEvent = (id) => {

    const updatedEvents = events.filter((event) => event.id !== id);

    setEvents(updatedEvents);
    localStorage.setItem("events", JSON.stringify(updatedEvents));
  };

  return (

    <div className="manage-events-page">

      <h1>Manage Events</h1>

      <form className="event-form" onSubmit={addEvent}>

        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e)=>setDate(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Venue"
          value={venue}
          onChange={(e)=>setVenue(e.target.value)}
          required
        />

        <button type="submit">Add Event</button>

      </form>

      <div className="events-list">

        {events.map((event)=>(
          <div key={event.id} className="event-card">

            <h3>{event.title}</h3>
            <p>Date: {event.date}</p>
            <p>Venue: {event.venue}</p>

            <button
              className="delete-btn"
              onClick={()=>deleteEvent(event.id)}
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ManageEvents;