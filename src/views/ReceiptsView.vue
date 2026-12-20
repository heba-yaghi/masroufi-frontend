<template>
  <section class="view-section space-y-6">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="glass-card rounded-2xl p-6 space-y-4">
        <h3 class="text-base font-extrabold text-slate-800">رفع ومسح فاتورة / إيصال (OCR)</h3>
        <p class="text-xs text-slate-500">ارفع صورة الإيصال ليقوم النظام باستخراج البيانات وتحويلها لمعاملة مالية تلقائياً</p>

        <label
          for="receipt-file-input"
          class="border-2 border-dashed border-brand-300 hover:border-brand-500 bg-brand-50/40 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition"
        >
          <div class="w-14 h-14 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-2xl mb-3">
            <i class="fa-solid fa-cloud-arrow-up"></i>
          </div>
          <span class="text-sm font-bold text-slate-700">اضغط لاختيار صورة الإيصال أو اسحبها هنا</span>
          <span class="text-xs text-slate-400 mt-1">يدعم PNG, JPG, WEBP (حتى 5MB)</span>
          <input id="receipt-file-input" type="file" accept="image/*" @change="onFileChange" class="hidden" />
        </label>

        <div v-if="previewUrl" class="space-y-3">
          <div class="relative rounded-xl overflow-hidden border border-slate-200 max-h-64 bg-slate-100 flex justify-center">
            <img :src="previewUrl" alt="معاينة الإيصال" class="object-contain max-h-64" />
          </div>
          <div class="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 px-3 py-2 rounded-xl font-bold">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
            <span>تم تحليل الإيصال واستخراج البيانات بنجاح! راجع الحقول بجانب الصورة.</span>
          </div>
        </div>
      </div>

      <div class="glass-card rounded-2xl p-6 space-y-4">
        <h3 class="text-base font-extrabold text-slate-800">البيانات المستخرجة من الإيصال</h3>
        <form @submit.prevent="submitReceipt" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">اسم المتجر / الجهة</label>
            <input v-model="form.merchant" type="text" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">المبلغ الإجمالي</label>
              <input v-model.number="form.amount" type="number" step="0.01" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-rose-600" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">تاريخ الفاتورة</label>
              <input v-model="form.date" type="date" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">التصنيف المقترح</label>
              <select v-model.number="form.categoryId" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
                <option v-for="c in store.categories" :key="c.id" :value="c.id">{{ c.name }}</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">المحفظة المخصوم منها</label>
              <select v-model.number="form.walletId" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
                <option v-for="w in store.wallets" :key="w.id" :value="w.id">{{ w.name }}</option>
              </select>
            </div>
          </div>
          <button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/20 transition flex items-center justify-center gap-2">
            <i class="fa-solid fa-check-double"></i>
            <span>اعتماد وتحويل إلى معاملة مالية</span>
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useMasroufiStore } from '@/stores/masroufi'
import { useToastStore } from '@/stores/toast'

const store = useMasroufiStore()
const toast = useToastStore()
const router = useRouter()

const previewUrl = ref('')
const form = reactive({
  merchant: 'أسواق التميمي - فرع العليا',
  amount: 245.5,
  date: '2026-12-15',
  categoryId: store.categories[1]?.id || 2,
  walletId: store.wallets[0]?.id || 1,
})

function onFileChange(e) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => {
    previewUrl.value = ev.target.result
    toast.show('تم مسح الإيصال واستخراج البيانات بنجاح!', 'success')
  }
  reader.readAsDataURL(file)
}

async function submitReceipt() {
  await store.addTransaction({
    type: 'expense',
    title: `إيصال: ${form.merchant}`,
    amount: form.amount,
    date: form.date,
    categoryId: form.categoryId,
    walletId: form.walletId,
  })
  toast.show('تم تحويل الإيصال إلى معاملة مصروفات بنجاح!', 'success')
  router.push('/transactions')
}
</script>
