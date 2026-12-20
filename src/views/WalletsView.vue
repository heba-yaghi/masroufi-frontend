<template>
  <section class="view-section space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 class="text-lg font-extrabold text-slate-800">المحافظ والحسابات البنكية</h3>
        <p class="text-xs text-slate-500">إدارة أرصدتك النقدية والبنكية والتحويل الفوري بينها</p>
      </div>
      <div class="flex gap-2.5">
        <button
          @click="store.activeModal = 'transfer'"
          class="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white text-xs sm:text-sm font-bold rounded-xl transition flex items-center gap-2"
        >
          <i class="fa-solid fa-right-left"></i>
          <span>تحويل بين المحافظ</span>
        </button>
        <button
          @click="store.activeModal = 'wallet'"
          class="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-brand-600/20 transition flex items-center gap-2"
        >
          <i class="fa-solid fa-plus"></i>
          <span>إضافة محفظة</span>
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div
        v-for="w in store.wallets"
        :key="w.id"
        :class="['rounded-3xl p-6 text-white bg-gradient-to-br shadow-lg relative overflow-hidden', w.color]"
      >
        <div class="absolute -left-6 -bottom-6 text-white/10 text-8xl pointer-events-none">
          <i :class="['fa-solid', w.icon]"></i>
        </div>
        <div class="flex items-center justify-between mb-6">
          <span class="px-3 py-1 bg-white/15 backdrop-blur-xs rounded-full text-xs font-bold">
            {{ typeLabels[w.type] || 'محفظة' }}
          </span>
          <i :class="['fa-solid text-xl text-white/80', w.icon]"></i>
        </div>
        <p class="text-xs text-white/75 font-semibold">{{ w.name }}</p>
        <h4 class="text-2xl sm:text-3xl font-extrabold mt-1 tracking-tight">{{ store.formatMoney(w.balance) }}</h4>
        <div class="mt-6 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-white/80">
          <span>الحالة: نشطة</span>
          <span>ID #{{ w.id }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useMasroufiStore } from '@/stores/masroufi'

const store = useMasroufiStore()
const typeLabels = { bank: 'حساب بنكي', cash: 'نقدي (كاش)', ewallet: 'محفظة إلكترونية' }
</script>
