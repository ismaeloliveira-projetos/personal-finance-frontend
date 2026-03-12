import { getSummary } from "@/services/get-summary"
import { getTransactions } from "@/services/get-transactions"
import { CreateTransactionModal } from "@/components/create-transaction-modal"

import { SummaryCards } from "@/components/summary-cards"
import { TransactionsTable } from "@/components/transactions-table"

export default async function Home() {
  const summary = await getSummary()
  const transactions = await getTransactions()

  return (
    <main className="p-10 space-y-10">

      <h1 className="text-3xl font-bold">
        Personal Finance Dashboard
      </h1>

      <div className="flex justify-between items-center">
  <h1 className="text-3xl font-bold">
    Personal Finance Dashboard
  </h1>

  <CreateTransactionModal />
</div>

      <SummaryCards
        income={summary.income}
        expense={summary.expense}
        balance={summary.balance}
      />

      <TransactionsTable transactions={transactions} />

    </main>
  )
}