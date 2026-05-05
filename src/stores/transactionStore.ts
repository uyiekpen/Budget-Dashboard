import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Transaction } from '../types'

export const useTransactionStore = defineStore('transactions', () => {
  const transactions = ref<Transaction[]>([])

  // Load from localStorage
  const loadTransactions = () => {
    const saved = localStorage.getItem('transactions')
    if (saved) {
      transactions.value = JSON.parse(saved)
    } else {
      // Mock data
      transactions.value = [
        {
          id: '1',
          description: 'Salary',
          amount: 5000,
          type: 'income',
          category: 'Salary',
          date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: 'Monthly salary'
        },
        {
          id: '2',
          description: 'Grocery Store',
          amount: 120,
          type: 'expense',
          category: 'Groceries',
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: 'Weekly groceries'
        },
        {
          id: '3',
          description: 'Coffee Shop',
          amount: 5.50,
          type: 'expense',
          category: 'Food & Dining',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: 'Morning coffee'
        },
        {
          id: '4',
          description: 'Freelance Project',
          amount: 1200,
          type: 'income',
          category: 'Side Income',
          date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: 'Web design project'
        },
        {
          id: '5',
          description: 'Gym Membership',
          amount: 50,
          type: 'expense',
          category: 'Health & Fitness',
          date: new Date().toISOString().split('T')[0],
          notes: 'Monthly gym fee'
        }
      ]
      saveTransactions()
    }
  }

  // Save to localStorage
  const saveTransactions = () => {
    localStorage.setItem('transactions', JSON.stringify(transactions.value))
  }

  // Add transaction
  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString()
    }
    transactions.value.push(newTransaction)
    saveTransactions()
    return newTransaction
  }

  // Update transaction
  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    const index = transactions.value.findIndex(t => t.id === id)
    if (index !== -1) {
      transactions.value[index] = { ...transactions.value[index], ...updates }
      saveTransactions()
    }
  }

  // Delete transaction
  const deleteTransaction = (id: string) => {
    transactions.value = transactions.value.filter(t => t.id !== id)
    saveTransactions()
  }

  // Get transactions by type
  const getByType = (type: 'income' | 'expense') => {
    return computed(() => transactions.value.filter(t => t.type === type))
  }

  // Get transactions by category
  const getByCategory = (category: string) => {
    return computed(() => transactions.value.filter(t => t.category === category))
  }

  // Get transactions for month
  const getByMonth = (year: number, month: number) => {
    return computed(() => {
      return transactions.value.filter(t => {
        const date = new Date(t.date)
        return date.getFullYear() === year && date.getMonth() === month
      })
    })
  }

  return {
    transactions,
    loadTransactions,
    saveTransactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getByType,
    getByCategory,
    getByMonth
  }
})
