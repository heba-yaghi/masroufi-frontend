<template>
  <section class="view-section space-y-6">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Profile & API Config -->
      <div class="glass-card rounded-2xl p-6 space-y-4">
        <h3 class="text-base font-extrabold text-slate-800 border-b border-slate-100 pb-3">إعدادات الحساب والربط البرمجي (API)</h3>
        <form @submit.prevent="onSave" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">الاسم الكامل</label>
            <input v-model="form.full_name" type="text" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">البريد الإلكتروني</label>
            <input v-model="form.email" type="email" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">رابط خادم Laravel API الأساسي</label>
            <input v-model="form.newApiUrl" type="url" dir="ltr" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-left font-mono" />
          </div>
          <button type="submit" class="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold rounded-xl transition">
            حفظ التغييرات
          </button>
        </form>
      </div>

      <!-- Categories Management -->
      <div class="glass-card rounded-2xl p-6 space-y-4">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 class="text-base font-extrabold text-slate-800">التصنيفات المالية</h3>
          <button @click="store.activeModal = 'category'" class="px-3 py-1.5 bg-brand-50 text-brand-700 hover:bg-brand-100 text-xs font-bold rounded-lg transition">
            + تصنيف جديد
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto">
          <div v-for="c in store.categories" :key="c.id" class="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <i :class="['fa-solid text-brand-600', c.icon]"></i>
              <span class="text-xs font-bold text-slate-800">{{ c.name }}</span>
            </div>
            <span :class="['text-[10px] px-2 py-0.5 rounded-full font-bold', c.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700']">
              {{ c.type === 'income' ? 'دخل' : 'مصروف' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue'
import { useMasroufiStore } from '@/stores/masroufi'

const store = useMasroufiStore()

const form = reactive({
  full_name: store.user.full_name,
  email: store.user.email,
  newApiUrl: store.apiBaseUrl,
})

function onSave() {
  store.saveProfile(form)
}
</script>
