import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'
import { useToastStore } from './toast'

export const useMasroufiStore = defineStore('masroufi', () => {
  const toast = useToastStore()

  // ==================== STATE ====================
  const mode = ref(localStorage.getItem('masroufi_mode') || 'demo') // 'demo' | 'api'
  const apiBaseUrl = ref(localStorage.getItem('masroufi_api_url') || import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1')
  const token = ref(localStorage.getItem('masroufi_token') || null)
  const currencySymbol = ref('ر.س')
  const showAuthModal = ref(false)
  const isSidebarOpen = ref(false)

  // Global Quick Modals
  const activeModal = ref(null) // 'transaction' | 'wallet' | 'transfer' | 'budget' | 'goal' | 'bill' | 'category' | null

  const user = ref({
    full_name: 'سارة أحمد',
    email: 'sara@masroufi.com',
    role: 'Admin',
  })

  const wallets = ref([
    { id: 1, name: 'الحساب البنكي الرئيسي', type: 'bank', balance: 14200, color: 'from-slate-800 to-slate-900', icon: 'fa-building-columns' },
    { id: 2, name: 'المحفظة النقدية (كاش)', type: 'cash', balance: 1850, color: 'from-brand-600 to-teal-600', icon: 'fa-money-bill-wave' },
    { id: 3, name: 'محفظة STC Pay الرقمية', type: 'ewallet', balance: 2400, color: 'from-indigo-600 to-purple-700', icon: 'fa-mobile-screen-button' },
  ])

  const categories = ref([
    { id: 1, name: 'الراتب والدخل', type: 'income', icon: 'fa-briefcase', color: '#10b981' },
    { id: 2, name: 'طعام ومطاعم', type: 'expense', icon: 'fa-utensils', color: '#f59e0b' },
    { id: 3, name: 'سكن وفواتير', type: 'expense', icon: 'fa-house', color: '#3b82f6' },
    { id: 4, name: 'مواصلات ووقود', type: 'expense', icon: 'fa-car', color: '#8b5cf6' },
    { id: 5, name: 'تسوق ومستلزمات', type: 'expense', icon: 'fa-bag-shopping', color: '#ec4899' },
    { id: 6, name: 'عمل حر واستثمار', type: 'income', icon: 'fa-chart-line', color: '#059669' },
  ])

  const transactions = ref([
    { id: 101, title: 'الراتب الشهري - ديسمبر', type: 'income', amount: 11000, walletId: 1, categoryId: 1, date: '2026-12-01' },
    { id: 102, title: 'إيجار الشقة الشهري', type: 'expense', amount: 3200, walletId: 1, categoryId: 3, date: '2026-12-03' },
    { id: 103, title: 'مقاضي الأسبوع - سوبرماركت', type: 'expense', amount: 640, walletId: 2, categoryId: 2, date: '2026-12-06' },
    { id: 104, title: 'عائد مشروع تصميم واجهات', type: 'income', amount: 1500, walletId: 3, categoryId: 6, date: '2026-12-09' },
    { id: 105, title: 'وقود السيارة وتنقلات', type: 'expense', amount: 380, walletId: 2, categoryId: 4, date: '2026-12-11' },
    { id: 106, title: 'عشاء عائلي', type: 'expense', amount: 420, walletId: 3, categoryId: 2, date: '2026-12-13' },
    { id: 107, title: 'ملابس ومستلزمات شتوية', type: 'expense', amount: 2180, walletId: 1, categoryId: 5, date: '2026-12-14' },
  ])

  const budgets = ref([
    { id: 1, categoryId: 2, limit: 1500 },
    { id: 2, categoryId: 3, limit: 3500 },
    { id: 3, categoryId: 4, limit: 800 },
    { id: 4, categoryId: 5, limit: 2200 },
  ])

  const goals = ref([
    { id: 1, title: 'صندوق الطوارئ العائلي', target: 30000, saved: 18500, deadline: '2027-05-01' },
    { id: 2, title: 'جهاز MacBook Pro للعمل', target: 9500, saved: 7200, deadline: '2027-02-15' },
    { id: 3, title: 'رحلة سياحية صيفية', target: 12000, saved: 3600, deadline: '2027-07-10' },
  ])

  const bills = ref([
    { id: 1, title: 'فاتورة الألياف البصرية (الإنترنت)', amount: 287, dueDate: '2026-12-20', paid: false },
    { id: 2, title: 'فاتورة الكهرباء الشهرية', amount: 340, dueDate: '2026-12-24', paid: false },
    { id: 3, title: 'اشتراك النادي الرياضي', amount: 450, dueDate: '2026-12-05', paid: true },
  ])

  const notifications = ref([
    { id: 1, text: 'اقتربت ميزانية "تسوق ومستلزمات" من الحد الأقصى (99%)!', time: 'منذ 15 دقيقة', unread: true },
    { id: 2, text: 'تذكير: فاتورة الإنترنت تستحق خلال 5 أيام.', time: 'منذ ساعتين', unread: true },
    { id: 3, text: 'تم إيداع 1,500 ر.س في محفظة STC Pay.', time: 'أمس', unread: false },
  ])

  const adminUsers = ref([
    { id: 1, name: 'سارة أحمد', email: 'sara@masroufi.com', role: 'Admin', active: true },
    { id: 2, name: 'محمد العتيبي', email: 'mohammed@masroufi.com', role: 'User', active: true },
    { id: 3, name: 'ليلى حسن', email: 'layla@masroufi.com', role: 'User', active: true },
    { id: 4, name: 'خالد المنصور', email: 'khaled@masroufi.com', role: 'User', active: false },
  ])

  // ==================== GETTERS / COMPUTED ====================
  const totalBalance = computed(() => wallets.value.reduce((sum, w) => sum + Number(w.balance), 0))
  const totalIncome = computed(() => transactions.value.filter((t) => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0))
  const totalExpense = computed(() => transactions.value.filter((t) => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0))
  const savingsRate = computed(() => (totalIncome.value > 0 ? Math.max(0, ((totalIncome.value - totalExpense.value) / totalIncome.value) * 100) : 0))
  const unpaidBillsCount = computed(() => bills.value.filter((b) => !b.paid).length)
  const hasUnreadNotifications = computed(() => notifications.value.some((n) => n.unread))

  const userInitials = computed(() => {
    const parts = (user.value.full_name || 'م').trim().split(/\s+/)
    if (parts.length >= 2) return `${parts[0][0]} ${parts[1][0]}`
    return parts[0][0] || 'م'
  })

  // ==================== HELPERS ====================
  const walletColors = { bank: 'from-slate-800 to-slate-900', cash: 'from-brand-600 to-teal-600', ewallet: 'from-indigo-600 to-purple-700' }
  const walletIcons = { bank: 'fa-building-columns', cash: 'fa-money-bill-wave', ewallet: 'fa-mobile-screen-button' }

  function formatMoney(amount) {
    return `${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} ${currencySymbol.value}`
  }

  function getCategory(id) {
    return categories.value.find((c) => Number(c.id) === Number(id)) || { name: 'عام', icon: 'fa-tag', color: '#059669' }
  }

  function getWallet(id) {
    return wallets.value.find((w) => Number(w.id) === Number(id)) || { name: 'محفظة' }
  }

  function extractArray(res) {
    if (!res?.data) return null
    if (Array.isArray(res.data)) return res.data
    if (Array.isArray(res.data.data)) return res.data.data
    return null
  }

  // ==================== CONNECTION & AUTH ====================
  function setConnectionMode(newMode) {
    mode.value = newMode
    localStorage.setItem('masroufi_mode', newMode)
    if (newMode === 'demo') {
      toast.show('تم التفعيل: الوضع التجريبي التفاعلي (Demo Mode)', 'info')
    } else {
      toast.show(`تم التفعيل: الاتصال المباشر مع ${apiBaseUrl.value}`, 'success')
      syncWithLaravelApi()
    }
  }

  async function syncWithLaravelApi() {
    try {
      const [wRes, cRes, tRes, bRes, gRes, billRes] = await Promise.allSettled([
        api.get('/wallets'),
        api.get('/categories'),
        api.get('/transactions'),
        api.get('/budgets'),
        api.get('/savings-goals'),
        api.get('/recurring-bills'),
      ])

      if (wRes.status === 'fulfilled') {
        const list = extractArray(wRes.value)
        if (list) {
          wallets.value = list.map((w) => {
            const type = w.wallet_type || w.type || 'bank'
            return {
              id: w.wallet_id ?? w.id,
              name: w.wallet_name || w.name,
              type,
              balance: parseFloat(w.balance || 0),
              color: walletColors[type] || walletColors.bank,
              icon: walletIcons[type] || walletIcons.bank,
            }
          })
        }
      }

      if (cRes.status === 'fulfilled') {
        const list = extractArray(cRes.value)
        if (list && list.length) {
          categories.value = list.map((c) => ({
            id: c.category_id ?? c.id,
            name: c.name || c.category_name,
            type: c.type || 'expense',
            icon: c.icon || 'fa-tag',
            color: c.color_hex || c.color || '#059669',
          }))
        }
      }

      if (tRes.status === 'fulfilled') {
        const list = extractArray(tRes.value)
        if (list) {
          transactions.value = list.map((t) => ({
            id: t.transaction_id ?? t.id,
            title: t.description || t.title || 'معاملة',
            type: t.transaction_type || t.type || 'expense',
            amount: parseFloat(t.amount || 0),
            walletId: Number(t.wallet_id ?? t.walletId),
            categoryId: Number(t.category_id ?? t.categoryId),
            date: (t.transaction_date || t.date || '').slice(0, 10),
          }))
        }
      }

      if (bRes.status === 'fulfilled') {
        const list = extractArray(bRes.value)
        if (list) {
          budgets.value = list.map((b) => ({
            id: b.budget_id ?? b.id,
            categoryId: Number(b.category_id ?? b.categoryId),
            limit: parseFloat(b.limit_amount ?? b.limit ?? b.amount ?? 0),
          }))
        }
      }

      if (gRes.status === 'fulfilled') {
        const list = extractArray(gRes.value)
        if (list) {
          goals.value = list.map((g) => ({
            id: g.goal_id ?? g.id,
            title: g.title || g.name || 'هدف ادخار',
            target: parseFloat(g.target_amount ?? g.target ?? 0),
            saved: parseFloat(g.current_amount ?? g.saved_amount ?? g.saved ?? 0),
            deadline: (g.deadline || g.target_date || '').slice(0, 10),
          }))
        }
      }

      if (billRes.status === 'fulfilled') {
        const list = extractArray(billRes.value)
        if (list) {
          bills.value = list.map((b) => ({
            id: b.bill_id ?? b.id,
            title: b.title || b.name || 'فاتورة',
            amount: parseFloat(b.amount || 0),
            dueDate: (b.due_date || b.dueDate || '').slice(0, 10),
            paid: Boolean(b.is_paid ?? b.paid ?? false),
          }))
        }
      }

      toast.show('تمت مزامنة البيانات من خادم Laravel بنجاح!', 'success')
    } catch (err) {
      const msg = err.response?.data?.message || err.message
      toast.show(`تعذر الجلب من الخادم (${msg}). تأكد من تشغيل php artisan serve ووجود Token صالح.`, 'warning')
    }
  }

  async function login({ email, password }) {
    try {
      const { data } = await api.post('/login', { email, password })
      const newToken = data.token || data.data?.token
      if (newToken) {
        token.value = newToken
        localStorage.setItem('masroufi_token', newToken)
      }
      const u = data.user || data.data?.user
      if (u) {
        user.value.full_name = u.full_name || u.name || user.value.full_name
        user.value.email = u.email || email
      }
      showAuthModal.value = false
      setConnectionMode('api')
      toast.show('تم تسجيل الدخول بنجاح وحفظ التوكن!', 'success')
      return true
    } catch (err) {
      toast.show(`فشل تسجيل الدخول: ${err.response?.data?.message || err.message}`, 'error')
      return false
    }
  }

  async function register(payload) {
    try {
      const { data } = await api.post('/register', {
        ...payload,
        password_confirmation: payload.password,
      })
      const newToken = data.token || data.data?.token
      if (newToken) {
        token.value = newToken
        localStorage.setItem('masroufi_token', newToken)
      }
      user.value.full_name = payload.full_name
      user.value.email = payload.email
      showAuthModal.value = false
      setConnectionMode('api')
      toast.show('تم إنشاء الحساب بنجاح!', 'success')
      return true
    } catch (err) {
      toast.show(`خطأ في التسجيل: ${err.response?.data?.message || err.message}`, 'error')
      return false
    }
  }

  function enterDemoMode() {
    showAuthModal.value = false
    setConnectionMode('demo')
  }

  // ==================== CRUD ACTIONS ====================
  async function addWallet({ name, type, balance }) {
    let createdId = Date.now()

    if (mode.value === 'api') {
      try {
        const { data } = await api.post('/wallets', { name, wallet_name: name, wallet_type: type, balance: Number(balance), currency_id: 1 })
        const w = data.data || data
        createdId = w.wallet_id ?? w.id ?? createdId
      } catch (err) {
        toast.show(`تنبيه API: ${err.response?.data?.message || err.message}`, 'warning')
      }
    }

    wallets.value.push({
      id: createdId,
      name,
      type,
      balance: Number(balance),
      color: walletColors[type] || walletColors.bank,
      icon: walletIcons[type] || walletIcons.bank,
    })
    toast.show(`تمت إضافة محفظة "${name}" بنجاح!`, 'success')
  }
async function transferBetweenWallets({ fromId, toId, amount }) {
    if (Number(fromId) === Number(toId)) {
      toast.show('لا يمكن التحويل إلى نفس المحفظة!', 'error')
      return false
    }
    const fromWallet = wallets.value.find((w) => Number(w.id) === Number(fromId))
    const toWallet = wallets.value.find((w) => Number(w.id) === Number(toId))
    if (!fromWallet || fromWallet.balance < Number(amount)) {
      toast.show('رصيد المحفظة المصدر غير كافٍ لإتمام التحويل!', 'error')
      return false
    }

    if (mode.value === 'api') {
      try {
        await Promise.all([
          api.patch(`/wallets/${fromId}`, { balance: Number(fromWallet.balance) - Number(amount) }),
          api.patch(`/wallets/${toId}`, { balance: Number(toWallet.balance) + Number(amount) }),
        ])
      } catch (err) {
        toast.show(`تنبيه API: ${err.response?.data?.message || err.message}`, 'warning')
      }
    }

    fromWallet.balance -= Number(amount)
    toWallet.balance += Number(amount)
    toast.show(`تم تحويل ${formatMoney(amount)} من "${fromWallet.name}" إلى "${toWallet.name}"`, 'success')
    return true
  }
  
async function addTransaction({ type, title, amount, date, walletId, categoryId }) {
    let createdId = Date.now()
    const wallet = wallets.value.find((w) => Number(w.id) === Number(walletId))
    if (wallet) {
      if (type === 'income') wallet.balance += Number(amount)
      else wallet.balance -= Number(amount)
    }

    if (mode.value === 'api') {
      try {
        const { data } = await api.post('/transactions', {
          description: title,
          transaction_type: type,
          amount: Number(amount),
          transaction_date: date,
          wallet_id: Number(walletId),
          category_id: Number(categoryId),
        })
        const t = data.data || data
        createdId = t.transaction_id ?? t.id ?? createdId
      } catch (err) {
        toast.show(`تنبيه API: ${err.response?.data?.message || err.message}`, 'warning')
      }
    }

    transactions.value.unshift({
      id: createdId,
      title,
      type,
      amount: Number(amount),
      walletId: Number(walletId),
      categoryId: Number(categoryId),
      date,
    })
    toast.show('تم تسجيل المعاملة وتحديث رصيد المحفظة تلقائياً!', 'success')
  }
  async function deleteTransaction(id) {
    const idx = transactions.value.findIndex((t) => t.id === id)
    if (idx === -1) return
    const tx = transactions.value[idx]

    if (mode.value === 'api') {
      try {
        await api.delete(`/transactions/${id}`)
      } catch (err) {
        toast.show(`تنبيه API: ${err.response?.data?.message || err.message}`, 'warning')
      }
    }

    const wallet = wallets.value.find((w) => Number(w.id) === Number(tx.walletId))
    if (wallet) {
      if (tx.type === 'income') wallet.balance -= Number(tx.amount)
      else wallet.balance += Number(tx.amount)
    }
    transactions.value.splice(idx, 1)
    toast.show('تم حذف المعاملة واستعادة الرصيد للمحفظة.', 'info')
  }

  async function saveBudget({ categoryId, limit }) {
    let createdId = Date.now()
    if (mode.value === 'api') {
      try {
        const { data } = await api.post('/budgets', {
          category_id: Number(categoryId),
          limit_amount: Number(limit),
          amount: Number(limit),
        })
        const b = data.data || data
        createdId = b.budget_id ?? b.id ?? createdId
      } catch (err) {
        toast.show(`تنبيه API: ${err.response?.data?.message || err.message}`, 'warning')
      }
    }

    const existing = budgets.value.find((b) => Number(b.categoryId) === Number(categoryId))
    if (existing) existing.limit = Number(limit)
    else budgets.value.push({ id: createdId, categoryId: Number(categoryId), limit: Number(limit) })
    toast.show('تم حفظ الميزانية الشهرية بنجاح!', 'success')
  }

  async function addGoal({ title, target, saved, deadline }) {
    let createdId = Date.now()
    if (mode.value === 'api') {
      try {
        const { data } = await api.post('/savings-goals', {
          title,
          target_amount: Number(target),
          current_amount: Number(saved),
          deadline,
        })
        const g = data.data || data
        createdId = g.goal_id ?? g.id ?? createdId
      } catch (err) {
        toast.show(`تنبيه API: ${err.response?.data?.message || err.message}`, 'warning')
      }
    }

    goals.value.push({
      id: createdId,
      title,
      target: Number(target),
      saved: Number(saved),
      deadline,
    })
    toast.show('تم إنشاء هدف الادخار بنجاح!', 'success')
  }

 async function depositToGoal(id, amount = 500) {
    const goal = goals.value.find((g) => g.id === id)
    if (!goal) return

    if (mode.value === 'api') {
      try {
        await api.patch(`/savings-goals/${id}`, { current_amount: Number(goal.saved) + Number(amount) })
      } catch (err) {
        toast.show(`تنبيه API: ${err.response?.data?.message || err.message}`, 'warning')
      }
    }

    goal.saved += Number(amount)
    toast.show(`رائع! تم إضافة ${amount} ر.س إلى هدف "${goal.title}"`, 'success')
  }

  async function addBill({ title, amount, dueDate }) {
    let createdId = Date.now()
    if (mode.value === 'api') {
      try {
        const { data } = await api.post('/recurring-bills', {
          title,
          amount: Number(amount),
          due_date: dueDate,
          is_paid: false,
        })
        const b = data.data || data
        createdId = b.bill_id ?? b.id ?? createdId
      } catch (err) {
        toast.show(`تنبيه API: ${err.response?.data?.message || err.message}`, 'warning')
      }
    }

    bills.value.push({
      id: createdId,
      title,
      amount: Number(amount),
      dueDate,
      paid: false,
    })
    toast.show('تمت جدولة الفاتورة المتكررة بنجاح!', 'success')
  }

  async function toggleBillPaid(id) {
    const bill = bills.value.find((b) => b.id === id)
    if (!bill) return

    const newStatus = !bill.paid
    if (mode.value === 'api') {
      try {
        await api.patch(`/recurring-bills/${id}`, { is_paid: newStatus })
      } catch (err) {
        toast.show(`تنبيه API: ${err.response?.data?.message || err.message}`, 'warning')
      }
    }

    bill.paid = newStatus
    toast.show(bill.paid ? `تم تسجيل سداد "${bill.title}"` : `تمت إعادة الفاتورة إلى قيد الانتظار`, 'info')
  }

  async function addCategory({ name, type }) {
    let createdId = Date.now()
    if (mode.value === 'api') {
      try {
        const { data } = await api.post('/categories', {
          name,
          type,
          icon: 'fa-tag',
          color_hex: '#059669',
        })
        const c = data.data || data
        createdId = c.category_id ?? c.id ?? createdId
      } catch (err) {
        toast.show(`تنبيه API: ${err.response?.data?.message || err.message}`, 'warning')
      }
    }

    categories.value.push({
      id: createdId,
      name,
      type,
      icon: 'fa-tag',
      color: '#059669',
    })
    toast.show('تمت إضافة التصنيف الجديد!', 'success')
  }

  function saveProfile({ full_name, email, newApiUrl }) {
    user.value.full_name = full_name
    user.value.email = email
    apiBaseUrl.value = newApiUrl
    localStorage.setItem('masroufi_api_url', newApiUrl)
    toast.show('تم حفظ إعدادات الحساب ورابط الـ API بنجاح!', 'success')
  }

  function toggleAdminUserStatus(id) {
    const u = adminUsers.value.find((usr) => usr.id === id)
    if (!u) return
    u.active = !u.active
    toast.show(`تم تحديث حالة حساب "${u.name}"`, 'info')
  }

  function markAllNotificationsRead() {
    notifications.value.forEach((n) => (n.unread = false))
  }

  return {
    mode,
    apiBaseUrl,
    token,
    currencySymbol,
    showAuthModal,
    isSidebarOpen,
    activeModal,
    user,
    userInitials,
    wallets,
    categories,
    transactions,
    budgets,
    goals,
    bills,
    notifications,
    adminUsers,
    totalBalance,
    totalIncome,
    totalExpense,
    savingsRate,
    unpaidBillsCount,
    hasUnreadNotifications,
    formatMoney,
    getCategory,
    getWallet,
    setConnectionMode,
    syncWithLaravelApi,
    login,
    register,
    enterDemoMode,
    addWallet,
    transferBetweenWallets,
    addTransaction,
    deleteTransaction,
    saveBudget,
    addGoal,
    depositToGoal,
    addBill,
    toggleBillPaid,
    addCategory,
    saveProfile,
    toggleAdminUserStatus,
    markAllNotificationsRead,
  }
})