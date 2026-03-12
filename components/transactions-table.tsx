import { Transaction } from "@/types/transaction"

type Props = {
  transactions: Transaction[]
}

export function TransactionsTable({ transactions }: Props) {
  return (
    <table className="w-full mt-8 border">
      <thead>
        <tr className="border-b">
          <th className="text-left p-2">Title</th>
          <th className="text-left p-2">Amount</th>
          <th className="text-left p-2">Type</th>
          <th className="text-left p-2">Category</th>
        </tr>
      </thead>

      <tbody>
        {transactions.map((t) => (
          <tr key={t.id} className="border-b">
            <td className="p-2">{t.title}</td>
            <td className="p-2">R$ {t.amount}</td>
            <td className="p-2">{t.type}</td>
            <td className="p-2">{t.category}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}