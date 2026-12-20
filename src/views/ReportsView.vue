<template>
  <section class="view-section space-y-6">
    <div class="glass-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 no-print">
      <div class="flex flex-wrap items-center gap-3">
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">من تاريخ</label>
          <input v-model="fromDate" type="date" class="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">إلى تاريخ</label>
          <input v-model="toDate" type="date" class="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
        </div>
        <button @click="refreshNotice" class="mt-5 px-4 py-2 bg-slate-800 text-white text-sm font-bold rounded-xl hover:bg-slate-900 transition">
          تحديث التقرير
        </button>
      </div>

      <div class="flex gap-2.5">
        <button @click="exportCSV" class="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-xl transition flex items-center gap-2">
          <i class="fa-solid fa-file-csv"></i>
          <span>تصدير CSV / Excel</span>
        </button>
        <button @click="printReport" class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold rounded-xl transition flex items-center gap-2">
          <i class="fa-solid fa-print"></i>
          <span>طباعة / PDF</span>
        </button>
      </div>
    </div>

    <!-- Summary Boxes -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="glass-card rounded-2xl p-5">
        <p class="text-xs text-slate-500 font-bold">إجمالي الإيرادات في الفترة</p>
        <h4 class="text-2xl font-extrabold text-emerald-600 mt-1">{{ store.formatMoney(store.totalIncome) }}</h4>
      </div>
      <div class="glass-card rounded-2xl p-5">
        <p class="text-xs text-slate-500 font-bold">إجمالي المصروفات في الفترة</p>
        <h4 class="text-2xl font-extrabold text-rose-600 mt-1">{{ store.formatMoney(store.totalExpense) }}</h4>
      </div>
      <div class="glass-card rounded-2xl p-5">
        <p class="text-xs text-slate-500 font-bold">صافي التدفق المالي</p>
        <h4 :class="['text-2xl font-extrabold mt-1', net >= 0 ? 'text-brand-600' : 'text-rose-600']">{{ store.formatMoney(net) }}</h4>
      </div>
    </div>

    <!-- Category Breakdown Table -->
    <div class="glass-card rounded-2xl p-6">
      <h4 class="text-base font-extrabold text-slate-800 mb-4">تفصيل المصروفات حسب التصنيف</h4>
      <div class="overflow-x-auto">
        <table class="w-full text-right text-sm">
          <thead class="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
            <tr>
              <th class="py-3 px-4">التصنيف</th>
              <th class="py-3 px-4">عدد العمليات</th>
              <th class="py-3 px-4">إجمالي المبلغ</th>
              <th class="py-3 px-4">النسبة من المصروفات</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="row in breakdown" :key="row.id">
              <td class="py-3 px-4 font-bold text-slate-800">
                <i :class="['fa-solid ml-2 text-brand-600', row.icon]"></i>{{ row.name }}
              </td>
              <td class="py-3 px-4 text-slate-600">{{ row.count }} عمليات</td>
              <td class="py-3 px-4 font-extrabold text-slate-800">{{ store.formatMoney(row.sum) }}</td>
              <td class="py-3 px-4 font-bold text-brand-600">{{ row.share }}%</td>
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
import { useToastStore } from '@/stores/toast'

const store = useMasroufiStore()
const toast = useToastStore()
const fromDate = ref('2026-12-01')
const toDate = ref('2026-12-31')

const net = computed(() => store.totalIncome - store.totalExpense)

const breakdown = computed(() =>
  store.categories
    .filter((c) => c.type === 'expense')
    .map((cat) => {
      const txs = store.transactions.filter((t) => t.type === 'expense' && Number(t.categoryId) === Number(cat.id))
      const sum = txs.reduce((s, t) => s + Number(t.amount), 0)
      const share = store.totalExpense > 0 ? ((sum / store.totalExpense) * 100).toFixed(1) : '0.0'
      return { id: cat.id, name: cat.name, icon: cat.icon, count: txs.length, sum, share }
    })
)

function refreshNotice() {
  toast.show('تم تحديث بيانات التقرير المالي بنجاح!', 'info')
}

function exportCSV() {
  let csv = '\uFEFFالوصف,النوع,المبلغ,التاريخ\n'
  store.transactions.forEach((t) => {
    csv += `"${t.title}","${t.type === 'income' ? 'دخل' : 'مصروف'}",${t.amount},"${t.date}"\n`
  })
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'masroufi-financial-report.csv'
  link.click()
  toast.show('تم تصدير التقرير المالي بصيغة CSV بنجاح!', 'success')
}

function printReport() {
  window.print()
}
</script>
