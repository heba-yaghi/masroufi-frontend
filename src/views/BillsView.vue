<template>
  <section class="view-section space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 class="text-lg font-extrabold text-slate-800">الفواتير والالتزامات المتكررة</h3>
        <p class="text-xs text-slate-500">جدولة الفواتير الشهرية والاشتراكات لتجنب التأخير</p>
      </div>
      <button
        @click="store.activeModal = 'bill'"
        class="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-brand-600/20 transition flex items-center gap-2"
      >
        <i class="fa-solid fa-plus"></i>
        <span>إضافة فاتورة متكررة</span>
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div v-for="b in store.bills" :key="b.id" class="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div class="flex items-start justify-between">
          <div>
            <h4 class="text-sm font-extrabold text-slate-800">{{ b.title }}</h4>
            <p class="text-xs text-slate-400 mt-1">تاريخ الاستحقاق: {{ b.dueDate }}</p>
          </div>
          <span :class="['px-2.5 py-1 rounded-full text-xs font-bold', b.paid ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700']">
            {{ b.paid ? 'مدفوعة' : 'قيد الانتظار' }}
          </span>
        </div>
        <div class="flex items-center justify-between pt-3 border-t border-slate-100">
          <span class="text-lg font-extrabold text-slate-800">{{ store.formatMoney(b.amount) }}</span>
          <button
            @click="store.toggleBillPaid(b.id)"
            :class="[
              'px-3.5 py-1.5 rounded-xl text-xs font-bold transition',
              b.paid ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-brand-600 text-white hover:bg-brand-700',
            ]"
          >
            {{ b.paid ? 'إلغاء الدفع' : 'تسديد الآن' }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useMasroufiStore } from '@/stores/masroufi'

const store = useMasroufiStore()
</script>
