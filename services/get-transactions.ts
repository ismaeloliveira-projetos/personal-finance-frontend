import { API_URL } from "./api"
import { Transaction } from "@/types/transaction"

export async function getTransactions(): Promise<Transaction[]> {
  const response = await fetch(`${API_URL}/transactions`, {
    headers: {
      "x-user-id": "user-1"
    },
    cache: "no-store"
  })

  return response.json()
}