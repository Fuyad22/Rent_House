<script setup>
import { computed } from 'vue'

const props = defineProps({
  role: {
    type: String,
    required: true,
    validator: (value) => ['admin', 'tenant'].includes(value)
  },
  collapsed: {
    type: Boolean,
    default: false
  }
})

// Navigation menus mapped by role
const adminMenu = [
  { name: 'Dashboard', to: '/admin/dashboard', icon: 'bi-speedometer2' },
  { name: 'Properties', to: '/admin/properties', icon: 'bi-building' },
  { name: 'Units', to: '/admin/units', icon: 'bi-door-closed' },
  { name: 'Tenants', to: '/admin/tenants', icon: 'bi-people' },
  { name: 'Leases', to: '/admin/leases', icon: 'bi-file-earmark-text' },
  { name: 'Payments', to: '/admin/payments', icon: 'bi-credit-card' },
  { name: 'Maintenance', to: '/admin/maintenance', icon: 'bi-tools' },
  { name: 'Complaints', to: '/admin/complaints', icon: 'bi-chat-left-text' },
  { name: 'Staff List', to: '/admin/staff', icon: 'bi-person-badge' },
  { name: 'Visitor Logs', to: '/admin/visitors', icon: 'bi-file-person' },
  { name: 'AI Forecasts', to: '/admin/ai-tools', icon: 'bi-cpu' },
  { name: 'Reports', to: '/admin/reports', icon: 'bi-graph-up-arrow' },
  { name: 'Notifications', to: '/admin/notifications', icon: 'bi-bell' },
  { name: 'Settings', to: '/admin/settings', icon: 'bi-gear' },
  { name: 'Profile', to: '/admin/profile', icon: 'bi-person' }
]

const tenantMenu = [
  { name: 'Dashboard', to: '/tenant/dashboard', icon: 'bi-grid-1x2' },
  { name: 'My Property', to: '/tenant/property', icon: 'bi-house-door' },
  { name: 'Lease Details', to: '/tenant/lease', icon: 'bi-file-earmark-ruled' },
  { name: 'Payment History', to: '/tenant/payments', icon: 'bi-wallet2' },
  { name: 'Pay Rent', to: '/tenant/pay-rent', icon: 'bi-credit-card-2-front' },
  { name: 'Maintenance', to: '/tenant/maintenance', icon: 'bi-wrench' },
  { name: 'Complaints', to: '/tenant/complaints', icon: 'bi-shield-exclamation' },
  { name: 'Visitor Passes', to: '/tenant/visitors', icon: 'bi-file-person' },
  { name: 'AI Assistant', to: '/tenant/ai-chat', icon: 'bi-robot' },
  { name: 'Notifications', to: '/tenant/notifications', icon: 'bi-bell' },
  { name: 'Profile', to: '/tenant/profile', icon: 'bi-person-circle' }
]

const activeMenu = computed(() => {
  return props.role === 'admin' ? adminMenu : tenantMenu
})
</script>

<template>
  <aside class="portal-sidebar" :class="{ 'collapsed': collapsed }">
    <!-- Brand Header -->
    <div class="sidebar-brand">
      <router-link :to="role === 'admin' ? '/admin/dashboard' : '/tenant/dashboard'" class="d-flex align-items-center text-white text-decoration-none fw-bold fs-5">
        <i class="bi bi-house-heart-fill text-primary me-2 fs-4"></i>
        <span class="sidebar-brand-text">Rent<span class="text-primary">House</span></span>
      </router-link>
    </div>

    <!-- Nav Items -->
    <div class="sidebar-nav">
      <router-link v-for="item in activeMenu" :key="item.to" :to="item.to" class="nav-item-link">
        <i :class="['bi', item.icon]"></i>
        <span class="nav-text">{{ item.name }}</span>
      </router-link>
    </div>

    <!-- Small footer element in sidebar -->
    <div class="p-3 border-top border-secondary opacity-25 mt-auto text-center" v-if="!collapsed">
      <small style="font-size: 0.7rem;">RentHouse v1.0.0</small>
    </div>
  </aside>
</template>

<style scoped>
.sidebar-brand-text {
  letter-spacing: -0.025em;
  font-weight: 800;
}
</style>
