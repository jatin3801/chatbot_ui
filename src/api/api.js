import { URLS } from "../config/urls";

export async function chatCompeletions(body) {
  try {
    const response = await fetch(URLS.CHAT_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return response;
  } catch (error) {
    console.log(error);
  }
}
