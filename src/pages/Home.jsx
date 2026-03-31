import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">

          <h1>MES College Marampally</h1>
          <h2>Smart Campus Event & Activity Hub</h2>

          <p>
            Discover campus events, participate in activities,
            and stay connected with everything happening in college.
          </p>

          <div className="hero-buttons">

            <Link to="/login">
              <button className="primary-btn">Login</button>
            </Link>

            <Link to="/register">
              <button className="secondary-btn">Register</button>
            </Link>

          </div>

        </div>
      </section>


      {/* ABOUT SECTION */}
      <section className="about">

        <div className="about-container">

          <h2>About the Event Hub</h2>

          <p>
            The MES College Event Hub is a modern digital platform designed
            to simplify the way students interact with campus activities.
            Students can explore upcoming events, register online,
            and stay informed about workshops, competitions,
            cultural festivals, and sports programs happening
            throughout the academic year.
          </p>

          <p>
            This platform helps organizers manage events efficiently
            while providing students with an easy way to participate
            in campus life and develop their skills beyond academics.
          </p>

        </div>

      </section>


      {/* FEATURES SECTION */}
      <section className="features">

        <h2>Why Use Event Hub?</h2>

        <div className="features-container">

          <div className="feature-card">
            <h3>Discover Events</h3>
            <p>
              Explore technical, cultural, and sports events happening
              across the campus.
            </p>
          </div>

          <div className="feature-card">
            <h3>Easy Registration</h3>
            <p>
              Register for events instantly through a simple
              and user-friendly interface.
            </p>
          </div>

          <div className="feature-card">
            <h3>Skill Development</h3>
            <p>
              Participate in competitions and workshops
              to enhance technical and creative skills.
            </p>
          </div>

        </div>

      </section>


      {/* UPCOMING EVENTS */}
      <section className="timeline">

        <h2>Upcoming Campus Activities</h2>

        <div className="timeline-container">

          <div className="timeline-item">
            <h3>Tech Fest</h3>
            <p>20 Aug 2026 – College Auditorium</p>
          </div>

          <div className="timeline-item">
            <h3>Hackathon</h3>
            <p>5 Sept 2026 – Computer Science Lab</p>
          </div>

          <div className="timeline-item">
            <h3>Treasure Hunt</h3>
            <p>15 Sept 2026 – College Campus</p>
          </div>

          <div className="timeline-item">
            <h3>Cultural Fest</h3>
            <p>25 Sept 2026 – Main Stage</p>
          </div>

        </div>

      </section>

{/* CAMPUS GALLERY */}

<section className="gallery">

  <h2>Campus Event Gallery</h2>

  <div className="gallery-container">

    <img src="https://images.unsplash.com/photo-1518770660439-4636190af475" alt="Tech Event"/>
    <img src="https://images.unsplash.com/photo-1506157786151-b8491531f063" alt="Cultural Event"/>
    <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b" alt="Sports Event"/>
    <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d" alt="Workshop"/>
    <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998" alt="Hackathon"/>
    <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f" alt="Student Activities"/>
        <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998" alt="Hackathon"/>
    <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f" alt="Student Activities"/>

  </div>

</section>

{/* ORGANIZING DEPARTMENTS */}

<section className="departments">

  <h2>Organizing Departments & Clubs</h2>

  <div className="department-container">

    <div className="department-card">
      <h3>Computer Science Department</h3>
      <p>Organizes technical events, hackathons, and coding competitions.</p>
    </div>

    <div className="department-card">
      <h3>Commerce Department</h3>
      <p>Conducts business quizzes, entrepreneurship programs, and seminars.</p>
    </div>

    <div className="department-card">
      <h3>Physical Education Department</h3>
      <p>Manages sports tournaments and fitness activities.</p>
    </div>

    <div className="department-card">
      <h3>Arts & Cultural Club</h3>
      <p>Organizes dance, music, drama, and creative competitions.</p>
    </div>

  </div>

</section>

      {/* STATISTICS SECTION */}
      <section className="stats">

        <div className="stats-container">

          <div className="stat-card">
            <h2>50+</h2>
            <p>Events Conducted</p>
          </div>

          <div className="stat-card">
            <h2>1200+</h2>
            <p>Student Participants</p>
          </div>

          <div className="stat-card">
            <h2>20+</h2>
            <p>Departments Involved</p>
          </div>

          <div className="stat-card">
            <h2>15+</h2>
            <p>Workshops & Competitions</p>
          </div>

        </div>

      </section>


      {/* CTA SECTION */}
      <section className="cta">

        <h2>Ready to Explore Campus Events?</h2>

        <p>
          Join the MES College Event Hub and start participating
          in exciting campus activities today.
        </p>

        <Link to="/register">
          <button className="primary-btn">Get Started</button>
        </Link>

      </section>

    </div>
  );
}

export default Home;