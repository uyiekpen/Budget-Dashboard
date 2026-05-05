<template>
  <div class="space-y-6">
    <div>
      <h2 class="text-3xl font-bold mb-2">Budget Management</h2>
      <p class="text-muted-foreground">Set and track budgets for your expense categories.</p>
    </div>

    <!-- Add Budget Form -->
    <div class="bg-card border border-border rounded-lg p-6">
      <h3 class="text-lg font-semibold mb-4">Set Budget</h3>
      <form @submit="handleAddBudget" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2">Category</label>
          <select
            v-model="newBudget.category"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          >
            <option value="">Select a category</option>
            <option v-for="cat in expenseCategories" :key="cat.id" :value="cat.name">
              {{ cat.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Budget Limit</label>
          <input
            v-model.number="newBudget.limit"
            type="number"
            placeholder="0.00"
            step="0.01"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Month</label>
          <input
            v-model="newBudget.month"
            type="month"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          />
        </div>
        <div class="flex items-end">
          <button
            type="submit"
            class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity"
          >
            Set Budget
          </button>
        </div>
      </form>
    </div>

    <!-- Budget Progress Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="budget in budgetStore.getCurrentMonthBudgets().value"
        :key="budget.id"
        class="bg-card border border-border rounded-lg p-6"
      >
        <div class="flex justify-between items-start mb-4">
          <div>
            <h4 class="font-semibold text-lg">{{ budget.category }}</h4>
            <p class="text-sm text-muted-foreground">{{ budget.month }}</p>
          </div>
          <button
            @click="deleteBudget(budget.id)"
            class="px-2 py-1 text-sm bg-destructive text-destructive-foreground rounded hover:opacity-90"
          >
            Delete
          </button>
        </div>

        <div class="mb-4">
          <div class="flex justify-between text-sm font-medium mb-2">
            <span>${{ budget.spent.toFixed(2) }}</span>
            <span>${{ budget.limit.toFixed(2) }}</span>
          </div>
          <div class="w-full bg-muted rounded-full h-3 overflow-hidden">
            <div
              class="h-full transition-all"
              :style="{ width: `${Math.min((budget.spent / budget.limit) * 100, 100)}%`, backgroundColor: getBudgetColor(budget) }"
            />
          </div>
        </div>

        <div class="flex justify-between items-center">
          <span class="text-sm text-muted-foreground">
            {{ ((budget.spent / budget.limit) * 100).toFixed(1) }}% used
          </span>
          <span :class="['text-sm font-semibold', getBudgetStatusClass(budget)]">
            {{ budget.limit - budget.spent > 0 ? 'Remaining: $' + (budget.limit - budget.spent).toFixed(2) : 'Over budget!' }}
          </span>
        </div>
      </div>
    </div>

    <!-- All Budgets Table -->
    <div class="bg-card border border-border rounded-lg p-6">
      <h3 class="text-lg font-semibold mb-4">All Budgets</h3>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-border">
              <th class="text-left py-3 px-4">Category</th>
              <th class="text-left py-3 px-4">Month</th>
              <th class="text-right py-3 px-4">Spent</th>
              <th class="text-right py-3 px-4">Limit</th>
              <th class="text-right py-3 px-4">Remaining</th>
              <th class="text-center py-3 px-4">Status</th>
              <th class="text-center py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="budget in budgetStore.budgets" :key="budget.id" class="border-b border-border hover:bg-muted">
              <td class="py-3 px-4 font-medium">{{ budget.category }}</td>
              <td class="py-3 px-4">{{ budget.month }}</td>
              <td class="py-3 px-4 text-right">${{ budget.spent.toFixed(2) }}</td>
              <td class="py-3 px-4 text-right font-semibold">${{ budget.limit.toFixed(2) }}</td>
              <td class="py-3 px-4 text-right" :class="{ 'text-red-600': budget.limit - budget.spent < 0 }">
                ${{ (budget.limit - budget.spent).toFixed(2) }}
              </td>
              <td class="py-3 px-4 text-center">
                <span
                  :class="[
                    'px-2 py-1 rounded text-xs font-semibold',
                    (budget.spent / budget.limit) < 0.7
                      ? 'bg-green-100 text-green-800'
                      : (budget.spent / budget.limit) < 1
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  ]"
                >
                  {{ (budget.spent / budget.limit) < 0.7 ? 'Good' : (budget.spent / budget.limit) < 1 ? 'Warning' : 'Over' }}
                </span>
              </td>
              <td class="py-3 px-4 text-center">
                <button
                  @click="deleteBudget(budget.id)"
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
import { ref, computed, onMounted } from 'vue'
import { useBudgetStore } from '../stores/budgetStore'
import { useCategoryStore } from '../stores/categoryStore'
import { Budget } from '../types'

const budgetStore = useBudgetStore()
const categoryStore = useCategoryStore()

const newBudget = ref<Omit<Budget, 'id' | 'spent'>>({
  category: '',
  limit: 0,
  month: new Date().toISOString().slice(0, 7)
})

const expenseCategories = computed(() => {
  return categoryStore.getCategoriesByType('expense')
})

onMounted(() => {
  budgetStore.updateSpentAmounts()
})

const handleAddBudget = () => {
  if (!newBudget.value.category || !newBudget.value.limit) {
    alert('Please fill in all required fields')
    return
  }

  budgetStore.addBudget({
    ...newBudget.value,
    spent: budgetStore.calculateSpentForCategory(newBudget.value.category, newBudget.value.month)
  })

  // Reset form
  newBudget.value = {
    category: '',
    limit: 0,
    month: new Date().toISOString().slice(0, 7)
  }
}

const deleteBudget = (id: string) => {
  if (confirm('Are you sure you want to delete this budget?')) {
    budgetStore.deleteBudget(id)
  }
}

const getBudgetColor = (budget: Budget) => {
  const percentage = (budget.spent / budget.limit) * 100
  if (percentage < 70) return '#10b981' // Green
  if (percentage < 100) return '#f59e0b' // Orange
  return '#ef4444' // Red
}

const getBudgetStatusClass = (budget: Budget) => {
  const percentage = (budget.spent / budget.limit) * 100
  if (percentage < 70) return 'text-green-600'
  if (percentage < 100) return 'text-yellow-600'
  return 'text-red-600'
}
</script>
