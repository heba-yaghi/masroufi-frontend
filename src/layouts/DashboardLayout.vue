<template>
  <div class="min-h-screen flex">
    <!-- Mobile Sidebar Backdrop -->
    <div
      v-if="store.isSidebarOpen"
      @click="store.isSidebarOpen = false"
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-30 lg:hidden"
    ></div>

    <!-- SIDEBAR NAVIGATION -->
    <aside
      :class="[
        'fixed lg:sticky top-0 right-0 z-40 h-screen w-72 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 shrink-0',
        store.isSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0',
      ]"
    >
      <!-- Brand Header -->
      <div class="p-5 flex items-center justify-between border-b border-slate-800">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-teal-400 text-white flex items-center justify-center text-lg shadow-md shadow-brand-500/20">
            <i class="fa-solid fa-wallet"></i>
          </div>
          <div>
            <span class="text-lg font-extrabold text-white tracking-wide block leading-none">مصروفي</span>
            <span class="text-[11px] text-brand-400 font-semibold">Masroufi FinTech v1</span>
          </div>
        </div>
        <button @click="store.isSidebarOpen = false" class="lg:hidden text-slate-400 hover:text-white p-2">
          <i class="fa-solid fa-xmark text-lg"></i>
        </button>
      </div>

      <!-- Navigation Links -->
      <nav class="flex-1 overflow-y-auto py-4 px-3 space-y-1 text-sm font-semibold">
        <p class="px-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">القائمة الرئيسية</p>

        <router-link to="/" exact-active-class="active" @click="closeMobile" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-800/70 transition text-right">
          <i class="fa-solid fa-chart-pie w-5 text-center"></i>
          <span>لوحة التحكم الرئيسية</span>
        </router-link>

        <router-link to="/wallets" @click="closeMobile" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-800/70 transition text-right">
          <i class="fa-solid fa-credit-card w-5 text-center"></i>
          <span>المحافظ والحسابات</span>
        </router-link>

        <router-link to="/transactions" @click="closeMobile" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-800/70 transition text-right">
          <i class="fa-solid fa-arrow-right-arrow-left w-5 text-center"></i>
          <span>المعاملات المالية</span>
        </router-link>

        <router-link to="/receipts" @click="closeMobile" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-800/70 transition text-right">
          <i class="fa-solid fa-receipt w-5 text-center"></i>
          <span>ماسح الإيصالات الذكي</span>
        </router-link>

        <p class="px-3 pt-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">التخطيط المالي</p>

        <router-link to="/budgets" @click="closeMobile" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-800/70 transition text-right">
          <i class="fa-solid fa-scale-balanced w-5 text-center"></i>
          <span>الميزانيات الشهرية</span>
        </router-link>

        <router-link to="/goals" @click="closeMobile" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-800/70 transition text-right">
          <i class="fa-solid fa-bullseye w-5 text-center"></i>
          <span>أهداف الادخار</span>
        </router-link>

        <router-link to="/bills" @click="closeMobile" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-800/70 transition text-right">
          <i class="fa-solid fa-calendar-check w-5 text-center"></i>
          <span>الفواتير المتكررة</span>
          <span class="mr-auto bg-amber-500/20 text-amber-400 text-xs px-2 py-0.5 rounded-full">{{ store.unpaidBillsCount }}</span>
        </router-link>

        <p class="px-3 pt-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">التحليلات والإدارة</p>

        <router-link to="/reports" @click="closeMobile" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-800/70 transition text-right">
          <i class="fa-solid fa-file-invoice-dollar w-5 text-center"></i>
          <span>التقارير والتحليلات</span>
        </router-link>

        <router-link to="/settings" @click="closeMobile" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-800/70 transition text-right">
          <i class="fa-solid fa-sliders w-5 text-center"></i>
          <span>التصنيفات والإعدادات</span>
        </router-link>

        <router-link to="/admin" @click="closeMobile" class="nav-item w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-800/70 transition text-right">
          <i class="fa-solid fa-shield-halved w-5 text-center text-brand-400"></i>
          <span>إدارة النظام (Admin)</span>
        </router-link>
      </nav>

      <!-- User Profile Footer -->
      <div class="p-4 border-t border-slate-800 bg-slate-950/40">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-brand-600/20 border border-brand-500/40 text-brand-400 flex items-center justify-center font-bold">
            {{ store.userInitials }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-bold text-white truncate">{{ store.user.full_name }}</p>
            <p class="text-xs text-slate-400 truncate">{{ store.user.email }}</p>
          </div>
          <button
            @click="store.showAuthModal = true"
            title="تسجيل الخروج / تبديل الحساب"
            class="p-2 text-slate-400 hover:text-rose-400 transition"
          >
            <i class="fa-solid fa-right-from-bracket"></i>
          </button>
        </div>
      </div>
    </aside>

    <!-- MAIN CONTENT AREA -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- TOP HEADER BAR -->
      <header class="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <button @click="store.isSidebarOpen = true" class="lg:hidden p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200">
            <i class="fa-solid fa-bars"></i>
          </button>
          <div>
            <h2 class="text-lg sm:text-xl font-extrabold text-slate-800">{{ route.meta.title }}</h2>
            <p class="text-xs text-slate-500 hidden sm:block">{{ route.meta.subtitle }}</p>
          </div>
        </div>

        <!-- Right Actions -->
        <div class="flex items-center gap-2.5 sm:gap-3">
          <!-- API / Demo Mode Switcher -->
          <div class="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              @click="store.setConnectionMode('demo')"
              :class="[
                'px-2.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5',
                store.mode === 'demo' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800',
              ]"
            >
              <span class="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>وضع تجريبي</span>
            </button>
            <button
              @click="store.setConnectionMode('api')"
              :class="[
                'px-2.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5',
                store.mode === 'api' ? 'bg-white text-brand-700 shadow-xs' : 'text-slate-500 hover:text-slate-800',
              ]"
            >
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Laravel API</span>
            </button>
          </div>

          <!-- Quick Add Transaction Button -->
          <button
            @click="store.activeModal = 'transaction'"
            class="px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-brand-600/20 transition flex items-center gap-2"
          >
            <i class="fa-solid fa-plus"></i>
            <span class="hidden sm:inline">معاملة جديدة</span>
          </button>

          <!-- Notifications Bell -->
          <div class="relative">
            <button
              @click="notifOpen = !notifOpen"
              class="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 relative transition"
            >
              <i class="fa-regular fa-bell"></i>
              <span v-if="store.hasUnreadNotifications" class="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>
            <div
              v-if="notifOpen"
              class="absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-30"
            >
              <div class="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                <span class="text-sm font-bold text-slate-800">التنبيهات المالية</span>
                <button @click="store.markAllNotificationsRead()" class="text-xs text-brand-600 font-semibold hover:underline">
                  تحديد كمقروء
                </button>
              </div>
              <div class="space-y-2.5 max-h-60 overflow-y-auto text-xs">
                <div
                  v-for="n in store.notifications"
                  :key="n.id"
                  :class="['p-2.5 rounded-xl', n.unread ? 'bg-brand-50/70 border border-brand-100' : 'bg-slate-50']"
                >
                  <p class="text-slate-800 font-semibold leading-snug">{{ n.text }}</p>
                  <span class="text-[10px] text-slate-400 mt-1 block">{{ n.time }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- DYNAMIC ROUTE VIEWS -->
      <main class="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useMasroufiStore } from '@/stores/masroufi'

const route = useRoute()
const store = useMasroufiStore()
const notifOpen = ref(false)

function closeMobile() {
  if (window.innerWidth < 1024) {
    store.isSidebarOpen = false
  }
}
</script>
