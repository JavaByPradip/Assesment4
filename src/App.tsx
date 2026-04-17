"use client";

import { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";

function App() {
  const [feedbacks, setFeedbacks] = useState<any[]>([]);

  const addFeedback = (newFeedback: any) => {
    setFeedbacks((prev) => [newFeedback, ...prev]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Smart Feedback App</h1>

      <FeedbackForm onAdd={addFeedback} />
      <FeedbackList feedbacks={feedbacks} />
    </div>
  );
}

export default App;