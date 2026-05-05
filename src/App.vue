<template>
  <div class="min-h-screen bg-background text-foreground">
    <nav class="border-b border-border bg-card">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center gap-2">
            <span class="text-2xl">💰</span>
            <h1 class="text-2xl font-bold text-primary">Budget Tracker</h1>
          </div>
          <div class="flex gap-6 items-center">
            <RouterLink
              to="/"
              :class="{ 'text-primary font-semibold': route.path === '/' }"
            >
              Dashboard
            </RouterLink>
            <RouterLink
              to="/transactions"
              :class="{
                'text-primary font-semibold': route.path === '/transactions',
              }"
            >
              Transactions
            </RouterLink>
            <RouterLink
              to="/categories"
              :class="{
                'text-primary font-semibold': route.path === '/categories',
              }"
            >
              Categories
            </RouterLink>
            <RouterLink
              to="/budget"
              :class="{
                'text-primary font-semibold': route.path === '/budget',
              }"
            >
              Budget
            </RouterLink>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from "vue-router";
import { onMounted } from "vue";
import { useTransactionStore } from "./stores/transactionStore";
import { useCategoryStore } from "./stores/categoryStore";
import { useBudgetStore } from "./stores/budgetStore";

const route = useRoute();

// Initialize stores
const transactionStore = useTransactionStore();
const categoryStore = useCategoryStore();
const budgetStore = useBudgetStore();

onMounted(() => {
  transactionStore.loadTransactions();
  categoryStore.loadCategories();
  budgetStore.loadBudgets();
});
</script>

<style scoped>
@reference "tailwindcss";
a {
  @apply transition-colors;
}
a:hover {
  color: hsl(var(--secondary));
}
</style>
