import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* College Info */}
        <div className="footer-section">
          <h3>MES College Marampally</h3>
          <p>
            Smart Campus Event & Activity Hub where students
            can explore, register and participate in campus events.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Events</li>
            <li>Login</li>
            <li>Register</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>MES College Marampally</p>
          <p>Aluva, Kerala</p>
          <p>Email: events@mes.ac.in</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 MES College Marampally | Event Hub</p>
      </div>

    </footer>
  );
}

export default Footer;