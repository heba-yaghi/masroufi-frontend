<template>
  <!-- 1. Add Transaction Modal -->
  <div
    v-if="store.activeModal === 'transaction'"
    class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="text-base font-extrabold text-slate-800">تسجيل معاملة مالية جديدة</h3>
        <button @click="close" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form @submit.prevent="submitTx" class="space-y-3.5">
        <div class="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
          <label class="cursor-pointer text-center">
            <input type="radio" v-model="txForm.type" value="expense" class="peer hidden" />
            <span class="block py-2 rounded-lg text-xs font-bold text-slate-600 peer-checked:bg-rose-600 peer-checked:text-white transition">مصروف (-)</span>
          </label>
          <label class="cursor-pointer text-center">
            <input type="radio" v-model="txForm.type" value="income" class="peer hidden" />
            <span class="block py-2 rounded-lg text-xs font-bold text-slate-600 peer-checked:bg-emerald-600 peer-checked:text-white transition">دخل (+)</span>
          </label>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">الوصف / العنوان</label>
          <input v-model="txForm.title" type="text" required placeholder="مثال: فاتورة مطعم، راتب شهري..." class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المبلغ</label>
            <input v-model.number="txForm.amount" type="number" step="0.01" required placeholder="0.00" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">التاريخ</label>
            <input v-model="txForm.date" type="date" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المحفظة</label>
            <select v-model.number="txForm.walletId" required class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
              <option v-for="w in store.wallets" :key="w.id" :value="w.id">{{ w.name }} ({{ store.formatMoney(w.balance) }})</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">التصنيف</label>
            <select v-model.number="txForm.categoryId" required class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
              <option v-for="c in store.categories" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </div>
        </div>
        <button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/20 transition">
          حفظ المعاملة وتحديث الرصيد
        </button>
      </form>
    </div>
  </div>

  <!-- 2. Add Wallet Modal -->
  <div
    v-if="store.activeModal === 'wallet'"
    class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="text-base font-extrabold text-slate-800">إضافة محفظة مالية جديدة</h3>
        <button @click="close" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form @submit.prevent="submitWallet" class="space-y-3.5">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">اسم المحفظة</label>
          <input v-model="walletForm.name" type="text" required placeholder="مثال: حساب الراجحي، كاش..." class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">نوع المحفظة</label>
            <select v-model="walletForm.type" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
              <option value="bank">حساب بنكي</option>
              <option value="cash">نقدي (كاش)</option>
              <option value="ewallet">محفظة إلكترونية</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">الرصيد الافتتاحي</label>
            <input v-model.number="walletForm.balance" type="number" step="0.01" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold" />
          </div>
        </div>
        <button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition">إنشاء المحفظة</button>
      </form>
    </div>
  </div>

  <!-- 3. Transfer Modal -->
  <div
    v-if="store.activeModal === 'transfer'"
    class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="text-base font-extrabold text-slate-800">تحويل رصيد بين المحافظ</h3>
        <button @click="close" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form @submit.prevent="submitTransfer" class="space-y-3.5">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">من محفظة (المصدر)</label>
          <select v-model.number="transferForm.fromId" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
            <option v-for="w in store.wallets" :key="w.id" :value="w.id">{{ w.name }} ({{ store.formatMoney(w.balance) }})</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">إلى محفظة (المستلم)</label>
          <select v-model.number="transferForm.toId" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
            <option v-for="w in store.wallets" :key="w.id" :value="w.id">{{ w.name }} ({{ store.formatMoney(w.balance) }})</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">المبلغ المراد تحويله</label>
          <input v-model.number="transferForm.amount" type="number" step="0.01" required placeholder="0.00" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold" />
        </div>
        <button type="submit" class="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition">تأكيد التحويل الفوري</button>
      </form>
    </div>
  </div>

  <!-- 4. Budget Modal -->
  <div
    v-if="store.activeModal === 'budget'"
    class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="text-base font-extrabold text-slate-800">تحديد ميزانية شهرية</h3>
        <button @click="close" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form @submit.prevent="submitBudget" class="space-y-3.5">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">التصنيف</label>
          <select v-model.number="budgetForm.categoryId" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
            <option v-for="c in store.categories" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">الحد الأقصى للإنفاق الشهري (ر.س)</label>
          <input v-model.number="budgetForm.limit" type="number" step="10" required placeholder="1500" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold" />
        </div>
        <button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition">حفظ الميزانية</button>
      </form>
    </div>
  </div>

  <!-- 5. Goal Modal -->
  <div
    v-if="store.activeModal === 'goal'"
    class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="text-base font-extrabold text-slate-800">إنشاء هدف ادخار جديد</h3>
        <button @click="close" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form @submit.prevent="submitGoal" class="space-y-3.5">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">اسم الهدف</label>
          <input v-model="goalForm.title" type="text" required placeholder="مثال: صندوق الطوارئ، شراء لابتوب..." class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المبلغ المستهدف</label>
            <input v-model.number="goalForm.target" type="number" required placeholder="10000" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">الرصيد المبدئي</label>
            <input v-model.number="goalForm.saved" type="number" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">تاريخ التحقيق المستهدف</label>
          <input v-model="goalForm.deadline" type="date" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
        </div>
        <button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition">إضافة الهدف</button>
      </form>
    </div>
  </div>

  <!-- 6. Bill Modal -->
  <div
    v-if="store.activeModal === 'bill'"
    class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="text-base font-extrabold text-slate-800">إضافة فاتورة متكررة</h3>
        <button @click="close" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form @submit.prevent="submitBill" class="space-y-3.5">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">اسم الفاتورة / الاشتراك</label>
          <input v-model="billForm.title" type="text" required placeholder="مثال: فاتورة الإنترنت، اشتراك النادي..." class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المبلغ الشهري</label>
            <input v-model.number="billForm.amount" type="number" step="0.01" required placeholder="250" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">تاريخ الاستحقاق القادم</label>
            <input v-model="billForm.dueDate" type="date" required class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
          </div>
        </div>
        <button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition">جدولة الفاتورة</button>
      </form>
    </div>
  </div>

  <!-- 7. Category Modal -->
  <div
    v-if="store.activeModal === 'category'"
    class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="text-base font-extrabold text-slate-800">إضافة تصنيف مالي جديد</h3>
        <button @click="close" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <form @submit.prevent="submitCategory" class="space-y-3.5">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">اسم التصنيف</label>
          <input v-model="catForm.name" type="text" required placeholder="مثال: تعليم، صحة، سفر..." class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">النوع</label>
          <select v-model="catForm.type" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
            <option value="expense">مصروف</option>
            <option value="income">دخل</option>
          </select>
        </div>
        <button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition">إضافة التصنيف</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { useMasroufiStore } from '@/stores/masroufi'

const store = useMasroufiStore()

const close = () => (store.activeModal = null)

const txForm = reactive({ type: 'expense', title: '', amount: null, date: '2026-12-15', walletId: 1, categoryId: 2 })
const walletForm = reactive({ name: '', type: 'bank', balance: 1000 })
const transferForm = reactive({ fromId: 1, toId: 2, amount: null })
const budgetForm = reactive({ categoryId: 2, limit: 1500 })
const goalForm = reactive({ title: '', target: 10000, saved: 0, deadline: '2027-06-01' })
const billForm = reactive({ title: '', amount: 250, dueDate: '2026-12-25' })
const catForm = reactive({ name: '', type: 'expense' })

watch(() => store.activeModal, (val) => {
  if (val === 'transaction') {
    txForm.walletId = store.wallets[0]?.id || 1
    txForm.categoryId = store.categories[0]?.id || 1
  } else if (val === 'transfer') {
    transferForm.fromId = store.wallets[0]?.id || 1
    transferForm.toId = store.wallets[1]?.id || store.wallets[0]?.id || 1
  } else if (val === 'budget') {
    budgetForm.categoryId = store.categories[0]?.id || 1
  }
})

async function submitTx() {
  await store.addTransaction(txForm)
  txForm.title = ''
  txForm.amount = null
  close()
}

async function submitWallet() {
  await store.addWallet(walletForm)
  walletForm.name = ''
  walletForm.balance = 1000
  close()
}

function submitTransfer() {
  if (store.transferBetweenWallets(transferForm)) {
    transferForm.amount = null
    close()
  }
}

function submitBudget() {
  store.saveBudget(budgetForm)
  close()
}

function submitGoal() {
  store.addGoal(goalForm)
  goalForm.title = ''
  goalForm.target = 10000
  goalForm.saved = 0
  close()
}

function submitBill() {
  store.addBill(billForm)
  billForm.title = ''
  billForm.amount = 250
  close()
}

function submitCategory() {
  store.addCategory(catForm)
  catForm.name = ''
  close()
}
</script>
