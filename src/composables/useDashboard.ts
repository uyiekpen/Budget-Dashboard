import { computed } from 'vue'
import { useTransactionStore } from '../stores/transactionStore'
import { DashboardStats } from '../types'

export function useDashboard() {
  const transactionStore = useTransactionStore()

  const stats = computed<DashboardStats>(() => {
    const income = transactionStore.transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)

    const expenses = transactionStore.transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    const balance = income - expenses
    const savingsRate = income > 0 ? (balance / income) * 100 : 0

    return {
      totalIncome: income,
      totalExpenses: expenses,
      balance,
      savingsRate
    }
  })

  const recentTransactions = computed(() => {
    return [...transactionStore.transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5)
  })

  const expensesByCategory = computed(() => {
    const grouped = new Map<string, number>()
    transactionStore.transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        grouped.set(t.category, (grouped.get(t.category) || 0) + t.amount)
      })
    return Array.from(grouped, ([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount)
  })

  const monthlyTrend = computed(() => {
    const months = new Map<string, { income: number; expenses: number }>()

    transactionStore.transactions.forEach(t => {
      const month = t.date.slice(0, 7)
      if (!months.has(month)) {
        months.set(month, { income: 0, expenses: 0 })
      }
      const data = months.get(month)!
      if (t.type === 'income') {
        data.income += t.amount
      } else {
        data.expenses += t.amount
      }
    })

    return Array.from(months, ([month, data]) => ({
      month,
      ...data
    }))
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-6) // Last 6 months
  })

  return {
    stats,
    recentTransactions,
    expensesByCategory,
    monthlyTrend
  }
}
