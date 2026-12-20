<template>
  <section class="view-section space-y-6">
    <!-- 4 KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
      <div class="glass-card rounded-2xl p-5 relative overflow-hidden">
        <div class="flex justify-between items-start">
          <div>
            <p class="text-xs font-bold text-slate-500">إجمالي الرصيد الكلي</p>
            <h3 class="text-2xl font-extrabold text-slate-800 mt-1">{{ store.formatMoney(store.totalBalance) }}</h3>
          </div>
          <div class="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center text-lg">
            <i class="fa-solid fa-vault"></i>
          </div>
        </div>
        <div class="mt-3 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
          <i class="fa-solid fa-arrow-trend-up"></i>
          <span>موزع على {{ store.wallets.length }} محافظ نشطة</span>
        </div>
      </div>

      <div class="glass-card rounded-2xl p-5">
        <div class="flex justify-between items-start">
          <div>
            <p class="text-xs font-bold text-slate-500">الدخل الشهري</p>
            <h3 class="text-2xl font-extrabold text-emerald-600 mt-1">{{ store.formatMoney(store.totalIncome) }}</h3>
          </div>
          <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">
            <i class="fa-solid fa-circle-arrow-down"></i>
          </div>
        </div>
        <div class="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
          <span class="text-emerald-600 font-bold">+8.5%</span>
          <span>مقارنة بالشهر الماضي</span>
        </div>
      </div>

      <div class="glass-card rounded-2xl p-5">
        <div class="flex justify-between items-start">
          <div>
            <p class="text-xs font-bold text-slate-500">المصروفات الشهرية</p>
            <h3 class="text-2xl font-extrabold text-rose-600 mt-1">{{ store.formatMoney(store.totalExpense) }}</h3>
          </div>
          <div class="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center text-lg">
            <i class="fa-solid fa-circle-arrow-up"></i>
          </div>
        </div>
        <div class="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
          <span class="text-emerald-600 font-bold">-4.2%</span>
          <span>ضمن حدود الميزانية الآمنة</span>
        </div>
      </div>

      <div class="glass-card rounded-2xl p-5">
        <div class="flex justify-between items-start">
          <div>
            <p class="text-xs font-bold text-slate-500">نسبة الادخار الشهري</p>
            <h3 class="text-2xl font-extrabold text-indigo-600 mt-1">{{ store.savingsRate.toFixed(1) }}%</h3>
          </div>
          <div class="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-lg">
            <i class="fa-solid fa-piggy-bank"></i>
          </div>
        </div>
        <div class="mt-3 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div
            class="bg-indigo-600 h-full rounded-full transition-all duration-500"
            :style="{ width: Math.min(100, store.savingsRate) + '%' }"
          ></div>
        </div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="glass-card rounded-2xl p-5 lg:col-span-2">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h3 class="text-base font-extrabold text-slate-800">تحليل التدفقات المالية (الدخل مقابل المصروفات)</h3>
            <p class="text-xs text-slate-400">مقارنة الأداء المالي خلال آخر 6 أشهر</p>
          </div>
          <span class="px-3 py-1 bg-brand-50 text-brand-700 text-xs font-bold rounded-lg">2026</span>
        </div>
        <div class="h-64">
          <canvas ref="barCanvas"></canvas>
        </div>
      </div>

      <div class="glass-card rounded-2xl p-5">
        <div class="mb-4">
          <h3 class="text-base font-extrabold text-slate-800">توزيع المصروفات</h3>
          <p class="text-xs text-slate-400">نسبة الإنفاق حسب كل تصنيف</p>
        </div>
        <div class="h-64 flex items-center justify-center">
          <canvas ref="doughnutCanvas"></canvas>
        </div>
      </div>
    </div>

    <!-- Bottom Row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="glass-card rounded-2xl p-5 lg:col-span-2">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-base font-extrabold text-slate-800">أحدث المعاملات المالية</h3>
          <router-link to="/transactions" class="text-xs font-bold text-brand-600 hover:underline">عرض الكل ←</router-link>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-right text-sm">
            <thead>
              <tr class="text-xs text-slate-400 border-b border-slate-100">
                <th class="pb-3 font-bold">المعاملة</th>
                <th class="pb-3 font-bold">التصنيف</th>
                <th class="pb-3 font-bold">المحفظة</th>
                <th class="pb-3 font-bold">التاريخ</th>
                <th class="pb-3 font-bold text-left">المبلغ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="tx in recentTransactions" :key="tx.id" class="hover:bg-slate-50/80 transition">
                <td class="py-3 font-bold text-slate-800">{{ tx.title }}</td>
                <td class="py-3 text-xs text-slate-500">
                  <i :class="['fa-solid ml-1 text-brand-600', store.getCategory(tx.categoryId).icon]"></i>
                  {{ store.getCategory(tx.categoryId).name }}
                </td>
                <td class="py-3 text-xs text-slate-500">{{ store.getWallet(tx.walletId).name }}</td>
                <td class="py-3 text-xs text-slate-400">{{ tx.date }}</td>
                <td :class="['py-3 font-extrabold text-left', tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600']">
                  {{ tx.type === 'income' ? '+' : '-' }}{{ store.formatMoney(tx.amount) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-base font-extrabold text-slate-800">فواتير تستحق قريباً</h3>
          <router-link to="/bills" class="text-xs font-bold text-brand-600 hover:underline">إدارة</router-link>
        </div>
        <div class="space-y-3">
          <template v-if="unpaidBills.length">
            <div v-for="b in unpaidBills" :key="b.id" class="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <p class="text-xs font-bold text-slate-800">{{ b.title }}</p>
                <p class="text-[11px] text-amber-600 font-semibold mt-0.5">
                  <i class="fa-regular fa-clock ml-1"></i>يستحق: {{ b.dueDate }}
                </p>
              </div>
              <span class="text-sm font-extrabold text-slate-800">{{ store.formatMoney(b.amount) }}</span>
            </div>
          </template>
          <p v-else class="text-xs text-slate-400 text-center py-6">لا توجد فواتير غير مدفوعة حالياً 🎉</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, watch, onBeforeUnmount } from 'vue'
import Chart from 'chart.js/auto'
import { useMasroufiStore } from '@/stores/masroufi'

const store = useMasroufiStore()
const barCanvas = ref(null)
const doughnutCanvas = ref(null)
let barChart = null
let doughnutChart = null

const recentTransactions = computed(() =>
  [...store.transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
)
const unpaidBills = computed(() => store.bills.filter((b) => !b.paid))

function renderCharts() {
  if (barCanvas.value) {
    if (barChart) barChart.destroy()
    barChart = new Chart(barCanvas.value, {
      type: 'bar',
      data: {
        labels: ['يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر (الحالي)'],
        datasets: [
          {
            label: 'الدخل',
            data: [11000, 11500, 11000, 12200, 11800, store.totalIncome],
            backgroundColor: '#10b981',
            borderRadius: 8,
          },
          {
            label: 'المصروفات',
            data: [7200, 6900, 7500, 6400, 7100, store.totalExpense],
            backgroundColor: '#f43f5e',
            borderRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { font: { family: 'Cairo', weight: 'bold' } } } },
        scales: {
          y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
          x: { grid: { display: false } },
        },
      },
    })
  }

  if (doughnutCanvas.value) {
    const expenseCats = store.categories.filter((c) => c.type === 'expense')
    const labels = []
    const data = []
    const colors = []
    expenseCats.forEach((cat) => {
      const spent = store.transactions
        .filter((t) => t.type === 'expense' && Number(t.categoryId) === Number(cat.id))
        .reduce((s, t) => s + Number(t.amount), 0)
      if (spent > 0) {
        labels.push(cat.name)
        data.push(spent)
        colors.push(cat.color)
      }
    })

    if (doughnutChart) doughnutChart.destroy()
    doughnutChart = new Chart(doughnutCanvas.value, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: '#ffffff' }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: { legend: { position: 'bottom', labels: { font: { family: 'Cairo', size: 11 } } } },
      },
    })
  }
}

onMounted(() => renderCharts())
watch(() => store.transactions, () => renderCharts(), { deep: true })
onBeforeUnmount(() => {
  if (barChart) barChart.destroy()
  if (doughnutChart) doughnutChart.destroy()
})
</script>
