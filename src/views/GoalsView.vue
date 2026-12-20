<template>
  <section class="view-section space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 class="text-lg font-extrabold text-slate-800">أهداف الادخار المستقبلية</h3>
        <p class="text-xs text-slate-500">خطط لأهدافك الكبيرة وتابع تقدمك خطوة بخطوة</p>
      </div>
      <button
        @click="store.activeModal = 'goal'"
        class="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-brand-600/20 transition flex items-center gap-2"
      >
        <i class="fa-solid fa-plus"></i>
        <span>إنشاء هدف ادخار</span>
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div v-for="g in store.goals" :key="g.id" class="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div>
          <div class="flex items-start justify-between gap-2">
            <h4 class="text-base font-extrabold text-slate-800">{{ g.title }}</h4>
            <span class="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-extrabold">
              {{ getPct(g).toFixed(0) }}%
            </span>
          </div>
          <p class="text-xs text-slate-400 mt-1">
            <i class="fa-regular fa-calendar ml-1"></i>الموعد المستهدف: {{ g.deadline }}
          </p>
        </div>

        <div class="space-y-2">
          <div class="flex justify-between text-xs font-bold">
            <span class="text-brand-600">المدخر: {{ store.formatMoney(g.saved) }}</span>
            <span class="text-slate-500">الهدف: {{ store.formatMoney(g.target) }}</span>
          </div>
          <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <div class="bg-gradient-to-l from-brand-500 to-indigo-500 h-full rounded-full transition-all duration-500" :style="{ width: getPct(g) + '%' }"></div>
          </div>
        </div>

        <button
          @click="store.depositToGoal(g.id, 500)"
          class="w-full py-2.5 bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2"
        >
          <i class="fa-solid fa-plus"></i>
          <span>إضافة دفعة ادخار (+500 ر.س)</span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useMasroufiStore } from '@/stores/masroufi'

const store = useMasroufiStore()
const getPct = (g) => (g.target > 0 ? Math.min(100, (g.saved / g.target) * 100) : 0)
</script>
