"use client"

import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"

import { createTransaction } from "@/services/create-transaction"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"

type FormData = {
  title: string
  amount: number
  type: "INCOME" | "EXPENSE"
  category?: string
}

export function CreateTransactionModal() {
  const { register, handleSubmit, reset } = useForm<FormData>()
  const router = useRouter()

  async function onSubmit(data: FormData) {
    await createTransaction(data)

    reset()

    router.refresh()
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>New Transaction</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Transaction</DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <Input placeholder="Title" {...register("title")} />

          <Input
            placeholder="Amount"
            type="number"
            {...register("amount", { valueAsNumber: true })}
          />

          <Input placeholder="Category" {...register("category")} />

          <select
            className="w-full border p-2 rounded"
            {...register("type")}
          >
            <option value="INCOME">Income</option>
            <option value="EXPENSE">Expense</option>
          </select>

          <Button type="submit">Create</Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}