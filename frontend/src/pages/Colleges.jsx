import { useState } from "react";
import API from "../api/api";

export default function Colleges() {
  const [district, setDistrict] = useState("");
  const [colleges, setColleges] = useState([]);

  const search = async () => {
    const res = await API.get(`/colleges/${district}`);
    setColleges(res.data);
  };

  return (
    <div>
      <h2>Government Colleges</h2>

      <input
        placeholder="Enter District"
        value={district}
        onChange={(e) => setDistrict(e.target.value)}
      />
      <button onClick={search}>Search</button>

      <ul>
        {colleges.map((c) => (
          <li key={c._id}>
            <b>{c.name}</b> - {c.medium}
            <br />
            Courses:
            {c.coursesOffered.map((co) => (
              <span key={co._id}> {co.name}, </span>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}
