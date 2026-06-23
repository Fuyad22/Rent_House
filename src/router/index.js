import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/authStore'

// Layouts
import PublicLayout from '@/layouts/PublicLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import TenantLayout from '@/layouts/TenantLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'

// Public Views
import Home from '@/views/public/Home.vue'
import About from '@/views/public/About.vue'
import Properties from '@/views/public/Properties.vue'
import PropertyDetails from '@/views/public/PropertyDetails.vue'
import Contact from '@/views/public/Contact.vue'
import Login from '@/views/public/Login.vue'
import Register from '@/views/public/Register.vue'

// Admin Views
import AdminDashboard from '@/views/admin/Dashboard.vue'
import AdminPropertyList from '@/views/admin/PropertyList.vue'
import AdminPropertyForm from '@/views/admin/PropertyForm.vue'
import AdminUnitList from '@/views/admin/UnitList.vue'
import AdminTenantList from '@/views/admin/TenantList.vue'
import AdminLeaseList from '@/views/admin/LeaseList.vue'
import AdminPaymentList from '@/views/admin/PaymentList.vue'
import AdminMaintenanceList from '@/views/admin/MaintenanceList.vue'
import AdminComplaintList from '@/views/admin/ComplaintList.vue'
import AdminReports from '@/views/admin/Reports.vue'
import AdminNotifications from '@/views/admin/Notifications.vue'
import AdminSettings from '@/views/admin/Settings.vue'
import AdminProfile from '@/views/admin/Profile.vue'
import AdminStaffList from '@/views/admin/StaffList.vue'
import AdminVisitorList from '@/views/admin/VisitorList.vue'
import AdminAiTools from '@/views/admin/AiTools.vue'

// Tenant Views
import TenantDashboard from '@/views/tenant/Dashboard.vue'
import TenantMyProperty from '@/views/tenant/MyProperty.vue'
import TenantLeaseDetails from '@/views/tenant/LeaseDetails.vue'
import TenantPaymentHistory from '@/views/tenant/PaymentHistory.vue'
import TenantPayRent from '@/views/tenant/PayRent.vue'
import TenantMaintenanceRequests from '@/views/tenant/MaintenanceRequests.vue'
import TenantComplaints from '@/views/tenant/Complaints.vue'
import TenantNotifications from '@/views/tenant/Notifications.vue'
import TenantProfile from '@/views/tenant/Profile.vue'
import TenantVisitorRegister from '@/views/tenant/VisitorRegister.vue'
import TenantAiChat from '@/views/tenant/AiChat.vue'

const routes = [
  // Public Routes
  {
    path: '/',
    component: PublicLayout,
    children: [
      { path: '', name: 'home', component: Home },
      { path: 'about', name: 'about', component: About },
      { path: 'properties', name: 'properties', component: Properties },
      { path: 'properties/:id', name: 'property-details', component: PropertyDetails, props: true },
      { path: 'contact', name: 'contact', component: Contact }
    ]
  },
  
  // Auth Routes
  {
    path: '/',
    component: AuthLayout,
    children: [
      { path: 'login', name: 'login', component: Login },
      { path: 'register', name: 'register', component: Register }
    ]
  },
  
  // Admin Routes
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, role: 'admin' },
    children: [
      { path: '', redirect: { name: 'admin-dashboard' } },
      { path: 'dashboard', name: 'admin-dashboard', component: AdminDashboard },
      { path: 'properties', name: 'admin-properties', component: AdminPropertyList },
      { path: 'properties/add', name: 'admin-properties-add', component: AdminPropertyForm, props: { isEdit: false } },
      { path: 'properties/edit/:id', name: 'admin-properties-edit', component: AdminPropertyForm, props: route => ({ isEdit: true, id: route.params.id }) },
      { path: 'units', name: 'admin-units', component: AdminUnitList },
      { path: 'tenants', name: 'admin-tenants', component: AdminTenantList },
      { path: 'leases', name: 'admin-leases', component: AdminLeaseList },
      { path: 'payments', name: 'admin-payments', component: AdminPaymentList },
      { path: 'maintenance', name: 'admin-maintenance', component: AdminMaintenanceList },
      { path: 'complaints', name: 'admin-complaints', component: AdminComplaintList },
      { path: 'reports', name: 'admin-reports', component: AdminReports },
      { path: 'notifications', name: 'admin-notifications', component: AdminNotifications },
      { path: 'settings', name: 'admin-settings', component: AdminSettings },
      { path: 'profile', name: 'admin-profile', component: AdminProfile },
      { path: 'staff', name: 'admin-staff', component: AdminStaffList },
      { path: 'visitors', name: 'admin-visitors', component: AdminVisitorList },
      { path: 'ai-tools', name: 'admin-ai-tools', component: AdminAiTools }
    ]
  },
  
  // Tenant Routes
  {
    path: '/tenant',
    component: TenantLayout,
    meta: { requiresAuth: true, role: 'tenant' },
    children: [
      { path: '', redirect: { name: 'tenant-dashboard' } },
      { path: 'dashboard', name: 'tenant-dashboard', component: TenantDashboard },
      { path: 'property', name: 'tenant-property', component: TenantMyProperty },
      { path: 'lease', name: 'tenant-lease', component: TenantLeaseDetails },
      { path: 'payments', name: 'tenant-payments', component: TenantPaymentHistory },
      { path: 'pay-rent', name: 'tenant-pay-rent', component: TenantPayRent },
      { path: 'maintenance', name: 'tenant-maintenance', component: TenantMaintenanceRequests },
      { path: 'complaints', name: 'tenant-complaints', component: TenantComplaints },
      { path: 'notifications', name: 'tenant-notifications', component: TenantNotifications },
      { path: 'profile', name: 'tenant-profile', component: TenantProfile },
      { path: 'visitors', name: 'tenant-visitors', component: TenantVisitorRegister },
      { path: 'ai-chat', name: 'tenant-ai-chat', component: TenantAiChat }
    ]
  },
  
  // Catch All (Redirect to Home)
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// Navigation Guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const requiredRole = to.matched.find(record => record.meta.role)?.meta.role
  
  if (requiresAuth) {
    if (!authStore.isAuthenticated) {
      next({ name: 'login', query: { redirect: to.fullPath } })
    } else if (requiredRole && authStore.role !== requiredRole) {
      // Role mismatch redirection
      if (authStore.role === 'admin') {
        next({ name: 'admin-dashboard' })
      } else if (authStore.role === 'tenant') {
        next({ name: 'tenant-dashboard' })
      } else {
        next('/')
      }
    } else {
      next()
    }
  } else {
    // If logged in, block access to Login and Register
    if (authStore.isAuthenticated && (to.name === 'login' || to.name === 'register')) {
      if (authStore.role === 'admin') {
        next({ name: 'admin-dashboard' })
      } else if (authStore.role === 'tenant') {
        next({ name: 'tenant-dashboard' })
      } else {
        next('/')
      }
    } else {
      next()
    }
  }
})

export default router
