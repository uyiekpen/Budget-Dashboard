import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Budget } from '../types'
import { useTransactionStore } from './transactionStore'

export const useBudgetStore = defineStore('budgets', () => {
  const budgets = ref<Budget[]>([])

  // Load from localStorage
  const loadBudgets = () => {
    const saved = localStorage.getItem('budgets')
    if (saved) {
      budgets.value = JSON.parse(saved)
    } else {
      // Mock budgets
      const currentMonth = new Date().toISOString().slice(0, 7)
      budgets.value = [
        {
          id: '1',
          category: 'Groceries',
          limit: 400,
          spent: 120,
          month: currentMonth
        },
        {
          id: '2',
          category: 'Food & Dining',
          limit: 200,
          spent: 5.50,
          month: currentMonth
        },
        {
          id: '3',
          category: 'Transportation',
          limit: 300,
          spent: 0,
          month: currentMonth
        },
        {
          id: '4',
          category: 'Entertainment',
          limit: 150,
          spent: 0,
          month: currentMonth
        },
        {
          id: '5',
          category: 'Health & Fitness',
          limit: 100,
          spent: 50,
          month: currentMonth
        }
      ]
      saveBudgets()
    }
  }

  // Save to localStorage
  const saveBudgets = () => {
    localStorage.setItem('budgets', JSON.stringify(budgets.value))
  }

  // Add budget
  const addBudget = (budget: Omit<Budget, 'id'>) => {
    const newBudget: Budget = {
      ...budget,
      id: Date.now().toString()
    }
    budgets.value.push(newBudget)
    saveBudgets()
    return newBudget
  }

  // Update budget
  const updateBudget = (id: string, updates: Partial<Budget>) => {
    const index = budgets.value.findIndex(b => b.id === id)
    if (index !== -1) {
      budgets.value[index] = { ...budgets.value[index], ...updates }
      saveBudgets()
    }
  }

  // Delete budget
  const deleteBudget = (id: string) => {
    budgets.value = budgets.value.filter(b => b.id !== id)
    saveBudgets()
  }

  // Get budgets for current month
  const getCurrentMonthBudgets = () => {
    const currentMonth = new Date().toISOString().slice(0, 7)
    return computed(() => budgets.value.filter(b => b.month === currentMonth))
  }

  // Calculate spent amount for category in month
  const calculateSpentForCategory = (category: string, month: string) => {
    const transactionStore = useTransactionStore()
    const [year, monthNum] = month.split('-').map(Number)
    const monthTransactions = transactionStore.getByMonth(year, monthNum - 1).value
    return monthTransactions
      .filter(t => t.category === category && t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  }

  // Update spent amounts
  const updateSpentAmounts = () => {
    budgets.value.forEach(budget => {
      budget.spent = calculateSpentForCategory(budget.category, budget.month)
    })
  }

  return {
    budgets,
    loadBudgets,
    saveBudgets,
    addBudget,
    updateBudget,
    deleteBudget,
    getCurrentMonthBudgets,
    calculateSpentForCategory,
    updateSpentAmounts
  }
})
