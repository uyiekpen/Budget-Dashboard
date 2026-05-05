<template>
  <div class="space-y-6">
    <div>
      <h2 class="text-3xl font-bold mb-2">Categories</h2>
      <p class="text-muted-foreground">Manage your transaction categories.</p>
    </div>

    <!-- Add Category Form -->
    <div class="bg-card border border-border rounded-lg p-6">
      <h3 class="text-lg font-semibold mb-4">Add New Category</h3>
      <form @submit="handleAddCategory" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2">Category Name</label>
          <input
            v-model="newCategory.name"
            type="text"
            placeholder="e.g., Entertainment"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Type</label>
          <select
            v-model="newCategory.type"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Color</label>
          <input
            v-model="newCategory.color"
            type="color"
            class="w-full px-3 py-2 border border-input rounded-md bg-background h-10"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Icon</label>
          <input
            v-model="newCategory.icon"
            type="text"
            placeholder="e.g., 🎬"
            class="w-full px-3 py-2 border border-input rounded-md bg-background"
          />
        </div>
        <div class="flex items-end">
          <button
            type="submit"
            class="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity"
          >
            Add Category
          </button>
        </div>
      </form>
    </div>

    <!-- Categories Grid -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Income Categories</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="category in categoryStore.getCategoriesByType('income')"
          :key="category.id"
          class="bg-card border border-border rounded-lg p-4 flex items-center justify-between"
          :style="{ borderLeftColor: category.color, borderLeftWidth: '4px' }"
        >
          <div class="flex items-center gap-3">
            <span class="text-2xl">{{ category.icon }}</span>
            <div>
              <p class="font-semibold">{{ category.name }}</p>
              <p class="text-xs text-muted-foreground">{{ category.type }}</p>
            </div>
          </div>
          <button
            @click="deleteCategory(category.id)"
            class="px-2 py-1 text-sm bg-destructive text-destructive-foreground rounded hover:opacity-90"
          >
            Delete
          </button>
        </div>
      </div>
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-4">Expense Categories</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="category in categoryStore.getCategoriesByType('expense')"
          :key="category.id"
          class="bg-card border border-border rounded-lg p-4 flex items-center justify-between"
          :style="{ borderLeftColor: category.color, borderLeftWidth: '4px' }"
        >
          <div class="flex items-center gap-3">
            <span class="text-2xl">{{ category.icon }}</span>
            <div>
              <p class="font-semibold">{{ category.name }}</p>
              <p class="text-xs text-muted-foreground">{{ category.type }}</p>
            </div>
          </div>
          <button
            @click="deleteCategory(category.id)"
            class="px-2 py-1 text-sm bg-destructive text-destructive-foreground rounded hover:opacity-90"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCategoryStore } from '../stores/categoryStore'
import { Category } from '../types'

const categoryStore = useCategoryStore()

const newCategory = ref<Omit<Category, 'id'>>({
  name: '',
  type: 'expense',
  color: '#ef4444',
  icon: '📌'
})

const handleAddCategory = () => {
  if (!newCategory.value.name) {
    alert('Please enter a category name')
    return
  }

  categoryStore.addCategory(newCategory.value)

  // Reset form
  newCategory.value = {
    name: '',
    type: 'expense',
    color: '#ef4444',
    icon: '📌'
  }
}

const deleteCategory = (id: string) => {
  if (confirm('Are you sure you want to delete this category?')) {
    categoryStore.deleteCategory(id)
  }
}
</script>
