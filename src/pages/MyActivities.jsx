import { useEffect, useState } from "react";

function MyActivities(){

  const [data, setData] = useState([]);

  useEffect(()=>{

    const user =
      JSON.parse(localStorage.getItem("user"));

    const all =
      JSON.parse(localStorage.getItem("activitiesJoined")) || [];

    const filtered =
      all.filter(
        (item)=> item.userEmail === user?.email
      );

    setData(filtered);

  },[]);

  return(

    <div style={{padding:"40px"}}>

      <h2>My Activities</h2>

      {data.length === 0 ? (
        <p>No activities joined</p>
      ) : (

        data.map((item)=>(
          <div key={item.id}>
            <p>{item.name}</p>
          </div>
        ))

      )}

    </div>
  );
}

export default MyActivities;