<template>
  <ToastContainer />
  <AuthModal />
  <AppModals />
  <router-view />
</template>

<script setup>
import ToastContainer from '@/components/ToastContainer.vue'
import AuthModal from '@/components/AuthModal.vue'
import AppModals from '@/components/AppModals.vue'
</script>
