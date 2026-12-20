<template>
  <section class="view-section space-y-6">
    <div class="glass-card rounded-2xl p-6">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="text-lg font-extrabold text-slate-800">إدارة المستخدمين والأدوار (Admin Control)</h3>
          <p class="text-xs text-slate-500">صلاحيات المشرف العام لإدارة حسابات المستخدمين وتفعيلها</p>
        </div>
        <span class="px-3 py-1.5 bg-slate-900 text-brand-400 text-xs font-bold rounded-xl">
          <i class="fa-solid fa-shield-halved ml-1"></i> صلاحية Admin
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-right text-sm">
          <thead class="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
            <tr>
              <th class="py-3 px-4">المستخدم</th>
              <th class="py-3 px-4">البريد الإلكتروني</th>
              <th class="py-3 px-4">الدور (Role)</th>
              <th class="py-3 px-4">الحالة</th>
              <th class="py-3 px-4 text-center">تبديل الحالة</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="u in store.adminUsers" :key="u.id">
              <td class="py-3.5 px-4 font-bold text-slate-800">{{ u.name }}</td>
              <td class="py-3.5 px-4 text-xs text-slate-500">{{ u.email }}</td>
              <td class="py-3.5 px-4">
                <span :class="['px-2.5 py-1 rounded-lg text-xs font-bold', u.role === 'Admin' ? 'bg-slate-900 text-brand-400' : 'bg-slate-100 text-slate-700']">
                  {{ u.role }}
                </span>
              </td>
              <td class="py-3.5 px-4">
                <span :class="['px-2.5 py-1 rounded-full text-xs font-bold', u.active ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700']">
                  {{ u.active ? 'نشط' : 'موقوف' }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-center">
                <button
                  @click="store.toggleAdminUserStatus(u.id)"
                  class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition"
                >
                  {{ u.active ? 'إيقاف الحساب' : 'تفعيل الحساب' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useMasroufiStore } from '@/stores/masroufi'

const store = useMasroufiStore()
</script>
