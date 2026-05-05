<template>
  <div class="space-y-8">
    <div>
      <h2 class="text-3xl font-bold mb-2">Dashboard</h2>
      <p class="text-muted-foreground">
        Welcome back! Here&apos;s your financial overview.
      </p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-card border border-border rounded-lg p-6">
        <p class="text-sm font-medium text-muted-foreground mb-2">
          Total Income
        </p>
        <p class="text-3xl font-bold text-green-600">
          ${{ stats.totalIncome.toFixed(2) }}
        </p>
      </div>
      <div class="bg-card border border-border rounded-lg p-6">
        <p class="text-sm font-medium text-muted-foreground mb-2">
          Total Expenses
        </p>
        <p class="text-3xl font-bold text-red-600">
          ${{ stats.totalExpenses.toFixed(2) }}
        </p>
      </div>
      <div class="bg-card border border-border rounded-lg p-6">
        <p class="text-sm font-medium text-muted-foreground mb-2">Balance</p>
        <p
          :class="[
            'text-3xl font-bold',
            stats.balance >= 0 ? 'text-primary' : 'text-destructive',
          ]"
        >
          ${{ stats.balance.toFixed(2) }}
        </p>
      </div>
      <div class="bg-card border border-border rounded-lg p-6">
        <p class="text-sm font-medium text-muted-foreground mb-2">
          Savings Rate
        </p>
        <p class="text-3xl font-bold text-secondary">
          {{ stats.savingsRate.toFixed(1) }}%
        </p>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Monthly Trend Chart -->
      <div class="bg-card border border-border rounded-lg p-6">
        <h3 class="text-lg font-semibold mb-4">Income vs Expenses Trend</h3>
        <div class="h-64 flex items-end justify-center gap-2">
          <div
            v-for="data in monthlyTrend"
            :key="data.month"
            class="flex flex-col items-center gap-2 flex-1"
          >
            <div class="flex gap-1 h-48 items-end gap-1">
              <div
                :style="{ height: `${(data.income / maxTrendValue) * 180}px` }"
                class="flex-1 bg-green-500 rounded-t opacity-80"
                :title="`Income: $${data.income.toFixed(2)}`"
              />
              <div
                :style="{
                  height: `${(data.expenses / maxTrendValue) * 180}px`,
                }"
                class="flex-1 bg-red-500 rounded-t opacity-80"
                :title="`Expenses: $${data.expenses.toFixed(2)}`"
              />
            </div>
            <span class="text-xs text-muted-foreground">{{ data.month }}</span>
          </div>
        </div>
        <div class="flex gap-4 justify-center mt-4 text-sm">
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 bg-green-500 rounded" />
            <span>Income</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 bg-red-500 rounded" />
            <span>Expenses</span>
          </div>
        </div>
      </div>

      <!-- Expenses by Category Breakdown -->
      <div class="bg-card border border-border rounded-lg p-6">
        <h3 class="text-lg font-semibold mb-4">Expenses by Category</h3>
        <div class="space-y-4">
          <div
            v-for="(item, index) in expensesByCategory"
            :key="index"
            class="flex items-center gap-3"
          >
            <div class="flex-1">
              <div class="flex justify-between items-center mb-1">
                <span class="text-sm font-medium">{{ item.category }}</span>
                <span class="text-sm font-semibold"
                  >${{ item.amount.toFixed(2) }}</span
                >
              </div>
              <div class="w-full bg-muted rounded-full h-2">
                <div
                  :style="{
                    width: `${(item.amount / (maxExpense || 1)) * 100}%`,
                    backgroundColor: COLORS[index % COLORS.length],
                  }"
                  class="h-full rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Transactions -->
    <div class="bg-card border border-border rounded-lg p-6">
      <h3 class="text-lg font-semibold mb-4">Recent Transactions</h3>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-border">
              <th class="text-left py-3 px-4">Description</th>
              <th class="text-left py-3 px-4">Category</th>
              <th class="text-left py-3 px-4">Date</th>
              <th class="text-right py-3 px-4">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="transaction in recentTransactions"
              :key="transaction.id"
              class="border-b border-border hover:bg-muted"
            >
              <td class="py-3 px-4">{{ transaction.description }}</td>
              <td class="py-3 px-4">{{ transaction.category }}</td>
              <td class="py-3 px-4">{{ formatDate(transaction.date) }}</td>
              <td
                class="py-3 px-4 text-right font-semibold"
                :class="{
                  'text-green-600': transaction.type === 'income',
                  'text-red-600': transaction.type === 'expense',
                }"
              >
                {{ transaction.type === "income" ? "+" : "-" }}${{
                  transaction.amount.toFixed(2)
                }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useDashboard } from "../composables/useDashboard";

const { stats, recentTransactions, expensesByCategory, monthlyTrend } =
  useDashboard();

const COLORS = [
  "#10b981",
  "#ef4444",
  "#f97316",
  "#0ea5e9",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#6366f1",
];

const maxTrendValue = computed(() => {
  const values = monthlyTrend.value.flatMap((d) => [d.income, d.expenses]);
  return Math.max(...values, 1);
});

const maxExpense = computed(() => {
  const amounts = expensesByCategory.value.map((e) => e.amount);
  return Math.max(...amounts, 1);
});

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};
</script>
