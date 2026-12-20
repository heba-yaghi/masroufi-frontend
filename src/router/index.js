import { createRouter, createWebHistory } from 'vue-router'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import { useMasroufiStore } from '@/stores/masroufi'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: {
      title: 'تسجيل الدخول | مصروفي',
      guestOnly: true,
    },
  },
  {
    path: '/',
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('@/views/DashboardView.vue'),
        meta: {
          title: 'لوحة التحكم الرئيسية',
          subtitle: 'نظرة شاملة على وضعك المالي، محافظك، وميزانيتك الشهرية',
        },
      },
      {
        path: 'wallets',
        name: 'wallets',
        component: () => import('@/views/WalletsView.vue'),
        meta: {
          title: 'المحافظ والحسابات',
          subtitle: 'إدارة أرصدتك النقدية والبنكية والتحويل الفوري بينها',
        },
      },
      {
        path: 'transactions',
        name: 'transactions',
        component: () => import('@/views/TransactionsView.vue'),
        meta: {
          title: 'المعاملات المالية',
          subtitle: 'سجل كامل بجميع حركات الدخل والمصروفات مع الفلترة المتقدمة',
        },
      },
      {
        path: 'receipts',
        name: 'receipts',
        component: () => import('@/views/ReceiptsView.vue'),
        meta: {
          title: 'ماسح الإيصالات الذكي',
          subtitle: 'استخراج بيانات الفواتير تلقائياً وتحويلها إلى معاملات مالية',
        },
      },
      {
        path: 'budgets',
        name: 'budgets',
        component: () => import('@/views/BudgetsView.vue'),
        meta: {
          title: 'الميزانيات الشهرية',
          subtitle: 'تحديد سقف الإنفاق لكل تصنيف ومتابعة الاستهلاك الفعلي',
        },
      },
      {
        path: 'goals',
        name: 'goals',
        component: () => import('@/views/GoalsView.vue'),
        meta: {
          title: 'أهداف الادخار',
          subtitle: 'خطط لأهدافك المالية المستقبلية وتابع نسبة الإنجاز',
        },
      },
      {
        path: 'bills',
        name: 'bills',
        component: () => import('@/views/BillsView.vue'),
        meta: {
          title: 'الفواتير المتكررة',
          subtitle: 'إدارة الالتزامات والاشتراكات الشهرية وتواريخ الاستحقاق',
        },
      },
      {
        path: 'reports',
        name: 'reports',
        component: () => import('@/views/ReportsView.vue'),
        meta: {
          title: 'التقارير والتحليلات',
          subtitle: 'تقارير مالية تفصيلية قابلة للتصدير والطباعة',
        },
      },
      {
        path: 'settings',
        name: 'settings',
        component: () => import('@/views/SettingsView.vue'),
        meta: {
          title: 'التصنيفات والإعدادات',
          subtitle: 'تخصيص التصنيفات المالية وإعدادات الحساب والربط البرمجي',
        },
      },
      {
        path: 'admin',
        name: 'admin',
        component: () => import('@/views/AdminView.vue'),
        meta: {
          title: 'إدارة النظام (Admin)',
          subtitle: 'لوحة تحكم المشرف لإدارة المستخدمين والأدوار والصلاحيات',
        },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const store = useMasroufiStore()
  const isAuthenticated = !store.showAuthModal

  if (to.matched.some((record) => record.meta.requiresAuth) && !isAuthenticated) {
    next({ name: 'login' })
  } else if (to.meta.guestOnly && isAuthenticated) {
    next({ name: 'dashboard' })
  } else {
    next()
  }
})

export default router