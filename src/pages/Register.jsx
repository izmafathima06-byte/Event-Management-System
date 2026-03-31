import { useState } from "react";
import "../styles/Register.css";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";

import { doc, setDoc } from "firebase/firestore";

function Register() {

  const [role, setRole] = useState("user");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const department = e.target.department.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    let newErrors = {};

    if (!name) newErrors.name = "Name is required";
    if (!department) newErrors.department = "Department is required";
    if (!email.includes("@")) newErrors.email = "Enter valid email";
    if (password.length < 6) newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        // 🔥 1. Create user in Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);

        const user = userCredential.user;

        // 🔥 2. Save extra details in Firestore
        await setDoc(doc(db, "users", user.uid), {
          name: name,
          department: department,
          email: email,
          role: role
        });

        setMessage("Registration Successful!");

      } catch (error) {
        console.error(error);
        setMessage("Registration failed");
      }
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <h2>Register</h2>

        <div className="role-toggle">
          <button type="button"
            className={role === "user" ? "active" : ""}
            onClick={() => setRole("user")}
          >
            User
          </button>

          <button type="button"
            className={role === "admin" ? "active" : ""}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleRegister}>

          <input name="name" type="text" placeholder="Full Name"/>
          <p className="error">{errors.name}</p>

          <input name="department" type="text" placeholder="Department"/>
          <p className="error">{errors.department}</p>

          <input name="email" type="email" placeholder="Email"/>
          <p className="error">{errors.email}</p>

          <input name="password" type="password" placeholder="Password"/>
          <p className="error">{errors.password}</p>

          <button className="register-btn">
            Register as {role}
          </button>

        </form>

        <p className="success">{message}</p>

      </div>
    </div>
  );
}

export default Register;