import { API_URL } from "./api"

type Data = {
  title: string
  amount: number
  type: "INCOME" | "EXPENSE"
  category?: string
}

export async function createTransaction(data: Data) {
  const response = await fetch(`${API_URL}/transactions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-user-id": "user-1"
    },
    body: JSON.stringify(data)
  })

  return response.json()
}