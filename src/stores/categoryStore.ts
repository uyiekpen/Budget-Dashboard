import { defineStore } from 'pinia'
import { ref } from 'vue'
import { Category } from '../types'

export const useCategoryStore = defineStore('categories', () => {
  const categories = ref<Category[]>([])

  // Load from localStorage
  const loadCategories = () => {
    const saved = localStorage.getItem('categories')
    if (saved) {
      categories.value = JSON.parse(saved)
    } else {
      // Default categories
      categories.value = [
        // Income categories
        {
          id: '1',
          name: 'Salary',
          color: '#10b981',
          icon: '💼',
          type: 'income'
        },
        {
          id: '2',
          name: 'Side Income',
          color: '#8b5cf6',
          icon: '🎯',
          type: 'income'
        },
        {
          id: '3',
          name: 'Investment Returns',
          color: '#f59e0b',
          icon: '📈',
          type: 'income'
        },
        // Expense categories
        {
          id: '4',
          name: 'Groceries',
          color: '#ef4444',
          icon: '🛒',
          type: 'expense'
        },
        {
          id: '5',
          name: 'Food & Dining',
          color: '#f97316',
          icon: '🍔',
          type: 'expense'
        },
        {
          id: '6',
          name: 'Transportation',
          color: '#0ea5e9',
          icon: '🚗',
          type: 'expense'
        },
        {
          id: '7',
          name: 'Utilities',
          color: '#06b6d4',
          icon: '💡',
          type: 'expense'
        },
        {
          id: '8',
          name: 'Entertainment',
          color: '#ec4899',
          icon: '🎬',
          type: 'expense'
        },
        {
          id: '9',
          name: 'Health & Fitness',
          color: '#6366f1',
          icon: '🏋️',
          type: 'expense'
        },
        {
          id: '10',
          name: 'Shopping',
          color: '#a855f7',
          icon: '🛍️',
          type: 'expense'
        },
        {
          id: '11',
          name: 'Housing',
          color: '#64748b',
          icon: '🏠',
          type: 'expense'
        },
        {
          id: '12',
          name: 'Other',
          color: '#64748b',
          icon: '📌',
          type: 'expense'
        }
      ]
      saveCategories()
    }
  }

  // Save to localStorage
  const saveCategories = () => {
    localStorage.setItem('categories', JSON.stringify(categories.value))
  }

  // Add category
  const addCategory = (category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString()
    }
    categories.value.push(newCategory)
    saveCategories()
    return newCategory
  }

  // Update category
  const updateCategory = (id: string, updates: Partial<Category>) => {
    const index = categories.value.findIndex(c => c.id === id)
    if (index !== -1) {
      categories.value[index] = { ...categories.value[index], ...updates }
      saveCategories()
    }
  }

  // Delete category
  const deleteCategory = (id: string) => {
    categories.value = categories.value.filter(c => c.id !== id)
    saveCategories()
  }

  // Get category by name
  const getCategoryByName = (name: string) => {
    return categories.value.find(c => c.name === name)
  }

  // Get categories by type
  const getCategoriesByType = (type: 'income' | 'expense') => {
    return categories.value.filter(c => c.type === type)
  }

  return {
    categories,
    loadCategories,
    saveCategories,
    addCategory,
    updateCategory,
    deleteCategory,
    getCategoryByName,
    getCategoriesByType
  }
})
