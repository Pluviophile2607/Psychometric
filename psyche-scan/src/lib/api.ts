import axios from "axios";
import { Scores } from "./scoring";

const N8N_WEBHOOK_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

export async function sendToN8n(scores: Scores, userEmail?: string) {
  if (!N8N_WEBHOOK_URL) {
    console.warn("N8N Webhook URL not configured");
    return;
  }

  try {
    const payload = {
      ...scores,
      email: userEmail, // Optional if we capture it
      timestamp: new Date().toISOString(),
    };

    const response = await axios.post(N8N_WEBHOOK_URL, payload);
    return response.data;
  } catch (error) {
    console.error("Failed to send data to n8n:", error);
    // throw error; // Optional: rethrow if we want UI to handle it
  }
}
