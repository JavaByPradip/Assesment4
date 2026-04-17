"use client";

import { useState } from "react";
import { submitFeedback } from "../actions/feedback";

function FeedbackForm({ onAdd }: any) {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (formData: FormData) => {
    setStatus("submitting");

    const result = await submitFeedback(formData);

    if (result.success) {
      onAdd(result.data);
      setStatus("success");
    }
  };

  return (
    <form action={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>Give Feedback</h2>

      <input name="name" placeholder="Your Name" required />
      <br /><br />

      <textarea name="message" placeholder="Your Feedback" required />
      <br /><br />

      <select name="rating">
        <option value="1">1 ⭐</option>
        <option value="2">2 ⭐</option>
        <option value="3">3 ⭐</option>
        <option value="4">4 ⭐</option>
        <option value="5">5 ⭐</option>
      </select>

      <br /><br />

      <button type="submit">
        {status === "submitting" ? "Submitting..." : "Submit"}
      </button>

      {status === "success" && <p>✅ Feedback submitted!</p>}
    </form>
  );
}

export default FeedbackForm;