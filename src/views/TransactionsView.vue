<template>
  <section class="view-section space-y-6">
    <!-- Filters Bar -->
    <div class="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
      <div class="flex-1 min-w-[200px] relative">
        <i class="fa-solid fa-magnifying-glass absolute right-3.5 top-3 text-slate-400 text-sm"></i>
        <input
          v-model="search"
          type="text"
          placeholder="ابحث بعنوان المعاملة أو الملاحظات..."
          class="w-full pr-10 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-500"
        />
      </div>
      <select v-model="typeFilter" class="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-brand-500">
        <option value="all">جميع الأنواع</option>
        <option value="income">الدخل (+)</option>
        <option value="expense">المصروفات (-)</option>
      </select>
      <select v-model="walletFilter" class="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-brand-500">
        <option value="all">جميع المحافظ</option>
        <option v-for="w in store.wallets" :key="w.id" :value="String(w.id)">{{ w.name }}</option>
      </select>
      <select v-model="catFilter" class="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-brand-500">
        <option value="all">جميع التصنيفات</option>
        <option v-for="c in store.categories" :key="c.id" :value="String(c.id)">{{ c.name }}</option>
      </select>
    </div>

    <!-- Transactions Table -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-right text-sm">
          <thead class="bg-slate-50 border-b border-slate-200 text-xs text-slate-500 uppercase">
            <tr>
              <th class="py-3.5 px-5 font-bold">الوصف / البيان</th>
              <th class="py-3.5 px-4 font-bold">النوع</th>
              <th class="py-3.5 px-4 font-bold">التصنيف</th>
              <th class="py-3.5 px-4 font-bold">المحفظة</th>
              <th class="py-3.5 px-4 font-bold">التاريخ</th>
              <th class="py-3.5 px-4 font-bold">المبلغ</th>
              <th class="py-3.5 px-5 font-bold text-center">إجراء</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <template v-if="filtered.length">
              <tr v-for="tx in filtered" :key="tx.id" class="hover:bg-slate-50 transition">
                <td class="py-3.5 px-5 font-bold text-slate-800">{{ tx.title }}</td>
                <td class="py-3.5 px-4">
                  <span :class="['px-2.5 py-1 rounded-full text-xs font-bold', tx.type === 'income' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700']">
                    {{ tx.type === 'income' ? 'دخل' : 'مصروف' }}
                  </span>
                </td>
                <td class="py-3.5 px-4 text-xs text-slate-600">
                  <i :class="['fa-solid ml-1.5 text-brand-600', store.getCategory(tx.categoryId).icon]"></i>
                  {{ store.getCategory(tx.categoryId).name }}
                </td>
                <td class="py-3.5 px-4 text-xs text-slate-600">{{ store.getWallet(tx.walletId).name }}</td>
                <td class="py-3.5 px-4 text-xs text-slate-400">{{ tx.date }}</td>
                <td :class="['py-3.5 px-4 font-extrabold', tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600']">
                  {{ tx.type === 'income' ? '+' : '-' }}{{ store.formatMoney(tx.amount) }}
                </td>
                <td class="py-3.5 px-5 text-center">
                  <button @click="store.deleteTransaction(tx.id)" title="حذف المعاملة" class="p-2 text-slate-400 hover:text-rose-600 transition">
                    <i class="fa-regular fa-trash-can"></i>
                  </button>
                </td>
              </tr>
            </template>
            <tr v-else>
              <td colspan="7" class="py-8 text-center text-slate-400 text-sm">لا توجد معاملات مطابقة لخيارات البحث</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMasroufiStore } from '@/stores/masroufi'

const store = useMasroufiStore()
const search = ref('')
const typeFilter = ref('all')
const walletFilter = ref('all')
const catFilter = ref('all')

const filtered = computed(() =>
  store.transactions
    .filter((tx) => {
      const matchSearch = tx.title.toLowerCase().includes(search.value.toLowerCase())
      const matchType = typeFilter.value === 'all' || tx.type === typeFilter.value
      const matchWallet = walletFilter.value === 'all' || String(tx.walletId) === walletFilter.value
      const matchCat = catFilter.value === 'all' || String(tx.categoryId) === catFilter.value
      return matchSearch && matchType && matchWallet && matchCat
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))
)
</script>
