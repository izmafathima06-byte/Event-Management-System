import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import Activities from "./pages/Activities";
import EventDetails from "./pages/EventDetails";
import EventRegister from "./pages/EventRegister";
import Dashboard from "./pages/Dashboard";
import MyEvents from "./pages/MyEvents";
import ManageEvents from "./pages/ManageEvents";
import AdminRegistrations from "./pages/AdminRegistrations";
import MyActivities from "./pages/MyActivities";
import AdminActivities from "./pages/AdminActivities";
import { auth } from "./firebase"; // adjust path if needed

console.log("Firebase Auth:", auth);
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
function App() {
 const testFirestore = async () => {
    try {
      await addDoc(collection(db, "test"), {
        name: "Izma",
        time: new Date()
      });
      console.log("Firestore working ✅");
    } catch (error) {
      console.error("Error:", error);
    }
  };

  testFirestore(); // 👈 call function

  return (
    <BrowserRouter>

  <Navbar />

  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/events" element={<Events />} />
    <Route path="/activities" element={<Activities />} />
    <Route path="/event/:id" element={<EventDetails />} />
    <Route path="/event-register/:id" element={<EventRegister />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/my-events" element={<MyEvents />} />
    <Route path="/manage-events" element={<ManageEvents />} />
    <Route path="/admin-registrations" element={<AdminRegistrations/>}/>
    <Route path="/my-activities" element={<MyActivities />} />
<Route path="/admin-activities" element={<AdminActivities />} />
  </Routes>

  <Footer />

</BrowserRouter>
  );
}

export default App;