"use server";

export async function submitFeedback(formData: FormData) {
  const name = formData.get("name") as string;
  const message = formData.get("message") as string;
  const rating = formData.get("rating") as string;

  console.log("New Feedback:", { name, message, rating });

  await new Promise((res) => setTimeout(res, 1000));

  return {
    success: true,
    data: { name, message, rating },
  };
}