import { useState } from "react";
import API from "../api/api";

export default function Aptitude() {
  const [answers, setAnswers] = useState([]);
  const questions = [
    { q: "Do you enjoy solving math problems?", tag: "Science" },
    { q: "Do you like reading history or economics?", tag: "Arts" },
    { q: "Are you interested in business and money?", tag: "Commerce" }
  ];

  const submit = async () => {
    const interests = answers.map((a) => a.tag);
    await API.put("/users/interests", { interests });
    alert("Aptitude submitted! Recommendations updated.");
  };

  return (
    <div>
      <h2>Aptitude Test</h2>

      {questions.map((q, i) => (
        <div key={i}>
          <p>{q.q}</p>
          <button onClick={() => setAnswers([...answers, q])}>Yes</button>
        </div>
      ))}

      <button onClick={submit}>Submit</button>
    </div>
  );
}
