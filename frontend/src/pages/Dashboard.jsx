import { useEffect, useState } from "react";
import API from "../api/api";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [reco, setReco] = useState([]);

  useEffect(() => {
    API.get("/users/profile").then((res) => setProfile(res.data));
    API.get("/recommendations").then((res) =>
      setReco(res.data.recommendations)
    );
  }, []);

  return (
    <div>
      <h2>Student Dashboard</h2>

      {profile && (
        <>
          <p><b>Name:</b> {profile.name}</p>
          <p><b>Class:</b> {profile.classLevel}</p>
          <p><b>Interests:</b> {profile.interests.join(", ")}</p>
        </>
      )}

      <h3>Recommended Courses</h3>
      <ul>
        {reco.map((c) => (
          <li key={c._id}>{c.name} ({c.stream})</li>
        ))}
      </ul>
    </div>
  );
}
