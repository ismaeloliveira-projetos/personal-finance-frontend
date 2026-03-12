import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Props = {
  income: number
  expense: number
  balance: number
}

export function SummaryCards({ income, expense, balance }: Props) {
  return (
    <div className="grid grid-cols-3 gap-6">
      
      <Card>
        <CardHeader>
          <CardTitle>Income</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-green-500">
            R$ {income}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Expense</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-red-500">
            R$ {expense}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Balance</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">
            R$ {balance}
          </p>
        </CardContent>
      </Card>

    </div>
  )
}