<template>
  <div class="space-y-6">
    <div>
      <h2 class="text-3xl font-bold mb-2">Transactions</h2>
      <p class="text-muted-foreground">Manage and track all your income and expenses.</p>
    </div>

    <!-- Add Transaction Form -->
    <div class="bg-card border border-border rounded-lg p-6">
      <h3 class="text-lg font-semibold mb-4">Add New Transaction</h3>
      <form @submit="handleAddTransaction" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2">Description</label>
          <input
            v-model="newTransaction.description"
            type="text"
            placeholder="e.g., Groceries"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Amount</label>
          <input
            v-model.number="newTransaction.amount"
            type="number"
            placeholder="0.00"
            step="0.01"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Type</label>
          <select
            v-model="newTransaction.type"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Category</label>
          <select
            v-model="newTransaction.category"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          >
            <option v-for="cat in filteredCategories" :key="cat.id" :value="cat.name">
              {{ cat.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Date</label>
          <input
            v-model="newTransaction.date"
            type="date"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          />
        </div>
        <div class="flex items-end">
          <button
            type="submit"
            class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity"
          >
            Add Transaction
          </button>
        </div>
      </form>
    </div>

    <!-- Transactions List -->
    <div class="bg-card border border-border rounded-lg p-6">
      <h3 class="text-lg font-semibold mb-4">All Transactions</h3>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-border">
              <th class="text-left py-3 px-4">Description</th>
              <th class="text-left py-3 px-4">Category</th>
              <th class="text-left py-3 px-4">Type</th>
              <th class="text-left py-3 px-4">Date</th>
              <th class="text-right py-3 px-4">Amount</th>
              <th class="text-center py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="transaction in transactionStore.transactions"
              :key="transaction.id"
              class="border-b border-border hover:bg-muted"
            >
              <td class="py-3 px-4">{{ transaction.description }}</td>
              <td class="py-3 px-4">{{ transaction.category }}</td>
              <td class="py-3 px-4">
                <span
                  :class="[
                    'px-2 py-1 rounded text-xs font-semibold',
                    transaction.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  ]"
                >
                  {{ transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1) }}
                </span>
              </td>
              <td class="py-3 px-4">{{ formatDate(transaction.date) }}</td>
              <td class="py-3 px-4 text-right font-semibold" :class="{ 'text-green-600': transaction.type === 'income', 'text-red-600': transaction.type === 'expense' }">
                {{ transaction.type === 'income' ? '+' : '-' }}${{ transaction.amount.toFixed(2) }}
              </td>
              <td class="py-3 px-4 text-center">
                <button
                  @click="deleteTransaction(transaction.id)"
                  class="px-2 py-1 text-sm bg-destructive text-destructive-foreground rounded hover:opacity-90"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTransactionStore } from '../stores/transactionStore'
import { useCategoryStore } from '../stores/categoryStore'
import { Transaction } from '../types'

const transactionStore = useTransactionStore()
const categoryStore = useCategoryStore()

const newTransaction = ref<Omit<Transaction, 'id'>>({
  description: '',
  amount: 0,
  type: 'expense',
  category: '',
  date: new Date().toISOString().split('T')[0],
  notes: ''
})

const filteredCategories = computed(() => {
  return categoryStore.getCategoriesByType(newTransaction.value.type)
})

const handleAddTransaction = () => {
  if (!newTransaction.value.description || !newTransaction.value.amount || !newTransaction.value.category) {
    alert('Please fill in all required fields')
    return
  }

  transactionStore.addTransaction({
    ...newTransaction.value,
    category: newTransaction.value.category || 'Other'
  })

  // Reset form
  newTransaction.value = {
    description: '',
    amount: 0,
    type: 'expense',
    category: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  }
}

const deleteTransaction = (id: string) => {
  if (confirm('Are you sure you want to delete this transaction?')) {
    transactionStore.deleteTransaction(id)
  }
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
</script>
