import { API_URL } from "./api"

export async function getSummary() {
  const response = await fetch(`${API_URL}/summary`, {
    headers: {
      "x-user-id": "user-1"
    },
    cache: "no-store"
  })

  return response.json()
}