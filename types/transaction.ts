export type Transaction = {
  id: string
  title: string
  amount: number
  type: "INCOME" | "EXPENSE"
  category?: string
  createdAt: string
}