import { useEffect, useState } from "react";
import "../styles/Activities.css";

// 🔥 Firebase
import { db, auth } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  query,
  where
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

function Activities() {

  // 🎯 Activities Data
  const activities = [
    {
      name: "Coding Club",
      description: "Learn programming, participate in hackathons and coding challenges.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
    },
    {
      name: "Photography Club",
      description: "Capture beautiful campus moments and improve photography skills.",
      image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
    },
    {
      name: "Music Club",
      description: "For students passionate about singing and musical instruments.",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d"
    },
    {
      name: "Dance Club",
      description: "Practice dance forms and perform in cultural programs.",
      image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e"
    },
    {
      name: "Debate Club",
      description: "Enhance public speaking and debating skills.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b"
    },
    {
      name: "Sports Club",
      description: "Participate in football, cricket, badminton and athletics.",
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b"
    }
  ];

  // 🔥 STATES
  const [user, setUser] = useState(undefined);
  const [joinedActivities, setJoinedActivities] = useState([]);

  // 🔥 AUTH LISTENER (FIXES LOGIN ISSUE)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log("USER:", currentUser);
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  // 🔥 FETCH USER ACTIVITIES (REAL-TIME)
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "activities"),
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      let data = [];
      snapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setJoinedActivities(data);
    });

    return () => unsubscribe();
  }, [user]);

  // ✅ JOIN ACTIVITY
  const handleJoin = async (activity) => {
    if (!user || !user.uid) {
      alert("Please login first!");
      return;
    }

    const exists = joinedActivities.find(
      (item) => item.activityName === activity.name
    );

    if (exists) {
      alert("Already requested or joined!");
      return;
    }

    try {
      await addDoc(collection(db, "activities"), {
        userId: user.uid,
        userEmail: user.email,
        activityName: activity.name,
        status: "pending"
      });

      alert("Request sent! Waiting for admin approval");
    } catch (error) {
      console.error(error);
      alert("Error joining activity");
    }
  };

  // ❌ LEAVE ACTIVITY
  const handleLeave = async (id) => {
    try {
      await deleteDoc(doc(db, "activities", id));
      alert("You left the activity");
    } catch (error) {
      console.error(error);
      alert("Error leaving activity");
    }
  };

  // 🔍 GET STATUS
  const getStatus = (activity) => {
    return joinedActivities.find(
      (item) => item.activityName === activity.name
    );
  };

  // ⏳ LOADING STATE
  if (user === undefined) {
    return (
      <h2 style={{ color: "white", textAlign: "center" }}>
        Loading...
      </h2>
    );
  }

  // ❌ NOT LOGGED IN
  if (user === null) {
    return (
      <h2 style={{ color: "white", textAlign: "center" }}>
        Please login to view activities
      </h2>
    );
  }

  return (
    <div className="activities-page">

      <h1>Campus Activities</h1>

      <p className="activity-subtitle">
        Explore student clubs and activities
      </p>

      <div className="activities-container">

        {activities.map((activity, index) => {

          const joined = getStatus(activity);

          return (
            <div className="activity-card" key={index}>

              <img src={activity.image} alt={activity.name} />

              <h3>{activity.name}</h3>

              <p>{activity.description}</p>

              {/* STATUS */}
              {joined && (
                <p style={{
                  padding:"6px 12px",
                  borderRadius:"20px",
                  display:"inline-block",
                  fontSize:"14px",
                  fontWeight:"bold",
                  background: joined.status === "approved" ? "#d4edda" : "#fff3cd",
                  color: joined.status === "approved" ? "green" : "orange"
                }}>
                  {joined.status === "approved"
                    ? "✔ Approved"
                    : "⏳ Pending Approval"}
                </p>
              )}

              {/* BUTTON */}
              {joined ? (
                <button
                  className="activity-btn leave"
                  onClick={() => handleLeave(joined.id)}
                >
                  Leave Activity
                </button>
              ) : (
                <button
                  className="activity-btn"
                  onClick={() => handleJoin(activity)}
                >
                  Join Activity
                </button>
              )}

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Activities;