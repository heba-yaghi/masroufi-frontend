<template>
  <ToastContainer />
  <AppModals />
  <router-view />
</template>

<script setup>
import ToastContainer from '@/components/ToastContainer.vue'
import AppModals from '@/components/AppModals.vue'
</script>