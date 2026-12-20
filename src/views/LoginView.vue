<template>
  <div class="min-h-screen bg-slate-900 flex items-center justify-center p-4 overflow-y-auto relative">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-32 -right-32 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-32 -left-32 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl"></div>
    </div>

    <div class="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 border border-slate-100">
      <!-- Logo Header -->
      <div class="text-center mb-6">
        <div
          class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 to-teal-400 text-white text-2xl shadow-lg shadow-brand-500/30 mb-3"
        >
          <i class="fa-solid fa-wallet"></i>
        </div>
        <h1 class="text-2xl font-extrabold text-slate-800">
          مصروفي <span class="text-brand-600">Masroufi</span>
        </h1>
        <p class="text-sm text-slate-500 mt-1">إدارة ذكية لمحافظك، ميزانيتك، وأهدافك المالية</p>
      </div>

      <!-- Auth Tabs -->
      <div class="grid grid-cols-2 bg-slate-100 p-1 rounded-xl mb-6">
        <button
          type="button"
          @click="tab = 'login'"
          :class="[
            'py-2 text-sm font-bold rounded-lg transition',
            tab === 'login' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-800',
          ]"
        >
          تسجيل الدخول
        </button>
        <button
          type="button"
          @click="tab = 'register'"
          :class="[
            'py-2 text-sm font-bold rounded-lg transition',
            tab === 'register' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600 hover:text-slate-800',
          ]"
        >
          إنشاء حساب جديد
        </button>
      </div>

      <!-- Login Form -->
      <form v-if="tab === 'login'" @submit.prevent="onLogin" class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">البريد الإلكتروني</label>
          <div class="relative">
            <span class="absolute inset-y-0 right-3 flex items-center text-slate-400">
              <i class="fa-regular fa-envelope"></i>
            </span>
            <input
              v-model="loginForm.email"
              type="email"
              required
              class="w-full pr-10 pl-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-500 focus:bg-white"
            />
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">كلمة المرور</label>
          <div class="relative">
            <span class="absolute inset-y-0 right-3 flex items-center text-slate-400">
              <i class="fa-solid fa-lock"></i>
            </span>
            <input
              v-model="loginForm.password"
              type="password"
              required
              class="w-full pr-10 pl-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-500 focus:bg-white"
            />
          </div>
        </div>
        <button
          type="submit"
          class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/25 transition flex items-center justify-center gap-2"
        >
          <span>دخول عبر الخادم (Live API)</span>
          <i class="fa-solid fa-arrow-left text-xs"></i>
        </button>
      </form>

      <!-- Register Form -->
      <form v-else @submit.prevent="onRegister" class="space-y-3.5">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">الاسم الكامل</label>
          <input
            v-model="regForm.full_name"
            type="text"
            required
            placeholder="مثال: سارة أحمد"
            class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-500"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">البريد الإلكتروني</label>
          <input
            v-model="regForm.email"
            type="email"
            required
            placeholder="sara@masroufi.com"
            class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-500"
          />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">العملة الافتراضية</label>
            <select
              v-model.number="regForm.default_currency_id"
              class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-500"
            >
              <option :value="1">ريال سعودي (SAR)</option>
              <option :value="2">دولار أمريكي (USD)</option>
              <option :value="3">دينار أردني (JOD)</option>
              <option :value="4">شيكل (ILS)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">كلمة المرور</label>
            <input
              v-model="regForm.password"
              type="password"
              required
              class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>
        <button
          type="submit"
          class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/25 transition"
        >
          إنشاء حساب والبدء
        </button>
      </form>

      <!-- Quick Demo Entry -->
      <div class="mt-6 pt-5 border-t border-slate-100 text-center">
        <p class="text-xs text-slate-400 mb-3">أو استكشف لوحة التحكم فوراً ببيانات تجريبية متكاملة</p>
        <button
          type="button"
          @click="onDemoMode"
          class="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-xl transition flex items-center justify-center gap-2"
        >
          <i class="fa-solid fa-bolt text-amber-400"></i>
          <span>دخول تجريبي سريع (Demo Mode)</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useMasroufiStore } from '@/stores/masroufi'

const store = useMasroufiStore()
const router = useRouter()
const tab = ref('login')

const loginForm = reactive({
  email: 'sara@masroufi.com',
  password: 'Password123!',
})

const regForm = reactive({
  full_name: '',
  email: '',
  default_currency_id: 1,
  password: 'Password123!',
})

async function onLogin() {
  await store.login(loginForm)
  if (!store.showAuthModal) {
    router.push({ name: 'dashboard' })
  }
}

async function onRegister() {
  await store.register(regForm)
  if (!store.showAuthModal) {
    router.push({ name: 'dashboard' })
  }
}

function onDemoMode() {
  store.enterDemoMode()
  router.push({ name: 'dashboard' })
}
</script>