import { useEffect, useState } from "react";
import API from "../api/api";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    API.get("/courses").then((res) => setCourses(res.data));
  }, []);

  return (
    <div>
      <h2>Available Degree Courses</h2>
      <ul>
        {courses.map((course) => (
          <li key={course._id}>
            <b>{course.name}</b> ({course.stream})<br />
            Careers: {course.careers.join(", ")}
          </li>
        ))}
      </ul>
    </div>
  );
}
