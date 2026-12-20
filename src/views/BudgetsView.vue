<template>
  <section class="view-section space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 class="text-lg font-extrabold text-slate-800">الميزانيات الشهرية حسب التصنيف</h3>
        <p class="text-xs text-slate-500">راقب سقف الإنفاق الشهري وتلقَّ تنبيهات ذكية قبل تجاوز الحد</p>
      </div>
      <button
        @click="store.activeModal = 'budget'"
        class="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-brand-600/20 transition flex items-center gap-2"
      >
        <i class="fa-solid fa-plus"></i>
        <span>تحديد ميزانية جديدة</span>
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div v-for="b in budgetCards" :key="b.id" class="glass-card rounded-2xl p-5 space-y-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <i :class="['fa-solid', b.cat.icon]"></i>
            </div>
            <div>
              <h4 class="text-sm font-extrabold text-slate-800">{{ b.cat.name }}</h4>
              <span class="text-[11px] text-slate-400">السقف الشهري: {{ store.formatMoney(b.limit) }}</span>
            </div>
          </div>
          <span :class="['px-2.5 py-1 rounded-full text-[11px] font-bold', b.badgeClass]">{{ b.statusText }}</span>
        </div>

        <div>
          <div class="flex justify-between text-xs font-bold mb-1.5">
            <span class="text-slate-600">المنفق: {{ store.formatMoney(b.spent) }}</span>
            <span class="text-slate-800">{{ b.pct.toFixed(0) }}%</span>
          </div>
          <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div :class="['h-full rounded-full transition-all duration-500', b.barColor]" :style="{ width: Math.min(100, b.pct) + '%' }"></div>
          </div>
        </div>

        <div class="text-xs text-slate-500 flex justify-between pt-2 border-t border-slate-100">
          <span>المتبقي المتاح:</span>
          <span :class="['font-extrabold', b.limit - b.spent < 0 ? 'text-rose-600' : 'text-emerald-600']">
            {{ store.formatMoney(Math.max(0, b.limit - b.spent)) }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useMasroufiStore } from '@/stores/masroufi'

const store = useMasroufiStore()

const budgetCards = computed(() =>
  store.budgets.map((b) => {
    const cat = store.getCategory(b.categoryId)
    const spent = store.transactions
      .filter((t) => t.type === 'expense' && Number(t.categoryId) === Number(b.categoryId))
      .reduce((s, t) => s + Number(t.amount), 0)
    const pct = b.limit > 0 ? (spent / b.limit) * 100 : 0

    let barColor = 'bg-emerald-500'
    let badgeClass = 'bg-emerald-50 text-emerald-700'
    let statusText = 'ضمن الحد الآمن'
    if (pct >= 95) {
      barColor = 'bg-rose-500'
      badgeClass = 'bg-rose-50 text-rose-700'
      statusText = 'تجاوز / حرج'
    } else if (pct >= 75) {
      barColor = 'bg-amber-500'
      badgeClass = 'bg-amber-50 text-amber-700'
      statusText = 'اقترب من الحد'
    }
    return { ...b, cat, spent, pct, barColor, badgeClass, statusText }
  })
)
</script>
