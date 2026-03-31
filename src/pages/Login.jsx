import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";

import { doc, getDoc } from "firebase/firestore";

function Login() {

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    let newErrors = {};

    // ✅ Validation
    if (!email.includes("@")) {
      newErrors.email = "Enter valid email";
    }

    if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        // 🔥 1. Firebase login
        const userCredential = await signInWithEmailAndPassword(auth, email, password);

        const user = userCredential.user;

        // 🔥 2. Get user data from Firestore
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {

          const userData = docSnap.data();
          const role = userData.role;

          setMessage("Login Successful!");

          // 🔥 3. Redirect based on role
          setTimeout(() => {
            if (role === "admin") {
              navigate("/dashboard");
            } else {
              navigate("/events");
            }
          }, 1000);

        } else {
          setMessage("User data not found");
        }

      } catch (error) {
        console.error(error);
        setMessage("Invalid Credentials");
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h2>Login</h2>

        <form onSubmit={handleLogin}>

          <input name="email" type="email" placeholder="Email"/>
          <p className="error">{errors.email}</p>

          <input name="password" type="password" placeholder="Password"/>
          <p className="error">{errors.password}</p>

          <button className="login-btn">
            Login
          </button>

        </form>

        <p className="success">{message}</p>

      </div>
    </div>
  );
}

export default Login;