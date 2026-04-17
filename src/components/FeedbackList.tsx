function FeedbackList({ feedbacks }: any) {
  return (
    <div>
      <h2>Feedback List</h2>

      {feedbacks.length === 0 && <p>No feedback yet</p>}

      <ul>
        {feedbacks.map((fb: any, index: number) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <strong>{fb.name}</strong> ({fb.rating}⭐)
            <p>{fb.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FeedbackList;