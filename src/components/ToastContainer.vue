<template>
  <div class="fixed bottom-5 left-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
    <div
      v-for="t in toastStore.toasts"
      :key="t.id"
      :class="[
        'pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border-r-4 text-xs font-bold transition-all duration-300',
        colorMap[t.type] || colorMap.info,
      ]"
    >
      <i :class="['fa-solid text-base', iconMap[t.type] || iconMap.info]"></i>
      <span class="flex-1 leading-relaxed">{{ t.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { useToastStore } from '@/stores/toast'

const toastStore = useToastStore()

const colorMap = {
  success: 'bg-emerald-900 text-white border-emerald-500',
  error: 'bg-rose-900 text-white border-rose-500',
  warning: 'bg-amber-900 text-white border-amber-500',
  info: 'bg-slate-900 text-white border-brand-500',
}

const iconMap = {
  success: 'fa-circle-check text-emerald-400',
  error: 'fa-circle-exclamation text-rose-400',
  warning: 'fa-triangle-exclamation text-amber-400',
  info: 'fa-circle-info text-brand-400',
}
</script>
