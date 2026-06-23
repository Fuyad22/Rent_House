<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'
import Sidebar from '@/components/Sidebar.vue'

const router = useRouter()
const authStore = useAuthStore()
const rentStore = useRentStore()

const isSidebarCollapsed = ref(false)

const currentUser = computed(() => authStore.currentUser)

// Get notifications specifically targeted to this tenant
const myNotifications = computed(() => {
  if (!currentUser.value) return []
  return rentStore.getNotificationsForTenant(currentUser.value.id)
})

const unreadNotifications = computed(() => {
  return myNotifications.value.filter(n => !n.read)
})

const toggleSidebar = () => {
  isSidebarCollapsed.value = !isSidebarCollapsed.value
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}

const markAllMyNotificationsAsRead = () => {
  if (!currentUser.value) return
  myNotifications.value.forEach(n => {
    rentStore.markNotificationRead(n.id)
  })
}
</script>

<template>
  <div class="portal-wrapper">
    <!-- Sidebar for Tenant -->
    <Sidebar role="tenant" :collapsed="isSidebarCollapsed" />

    <!-- Main Content Panel -->
    <div class="portal-content">
      <!-- Header -->
      <header class="portal-header shadow-sm bg-white">
        <div class="d-flex align-items-center">
          <button @click="toggleSidebar" class="btn btn-link text-dark p-0 me-3 fs-4" id="tenantSidebarToggle">
            <i :class="isSidebarCollapsed ? 'bi bi-justify' : 'bi bi-justify-left'"></i>
          </button>
          
          <!-- Quick Tenant Unit Banner -->
          <div class="d-flex flex-column text-start">
            <span class="fw-bold text-dark fs-7 lh-sm">
              {{ currentUser?.propertyName || 'No Property Assigned' }}
            </span>
            <span class="text-muted small lh-sm" style="font-size: 0.75rem;">
              {{ currentUser?.flatNo || 'Unit Details' }}
            </span>
          </div>
        </div>

        <div class="d-flex align-items-center gap-3">
          <!-- Notification Dropdown -->
          <div class="dropdown">
            <button class="btn btn-light rounded-circle position-relative p-2" type="button" data-bs-toggle="dropdown" aria-expanded="false">
              <i class="bi bi-bell-fill fs-5"></i>
              <span v-if="unreadNotifications.length > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style="margin-left: -5px; margin-top: 5px;">
                {{ unreadNotifications.length }}
              </span>
            </button>
            <ul class="dropdown-menu dropdown-menu-end shadow border-0 py-2" style="width: 320px; max-height: 400px; overflow-y: auto;">
              <li class="px-3 py-2 border-bottom d-flex justify-content-between align-items-center">
                <span class="fw-bold">My Alerts</span>
                <button v-if="unreadNotifications.length > 0" @click="markAllMyNotificationsAsRead" class="btn btn-link btn-sm text-decoration-none p-0">Clear all</button>
              </li>
              <li v-if="myNotifications.length === 0" class="px-3 py-4 text-center text-muted">
                <i class="bi bi-bell-slash fs-3 mb-2 d-block"></i>
                <small>No announcements for you</small>
              </li>
              <li v-for="notif in myNotifications.slice(0, 5)" :key="notif.id" class="border-bottom">
                <a class="dropdown-item px-3 py-2" href="#" @click.prevent="rentStore.markNotificationRead(notif.id)">
                  <div class="d-flex justify-content-between">
                    <span class="fw-semibold text-truncate text-dark" style="max-width: 200px;" :class="{'fw-bold': !notif.read}">{{ notif.title }}</span>
                    <small class="text-muted">{{ notif.date }}</small>
                  </div>
                  <p class="mb-0 text-muted text-wrap text-truncate-2 small mt-1">{{ notif.content }}</p>
                </a>
              </li>
              <li class="text-center pt-2">
                <router-link :to="{ name: 'tenant-notifications' }" class="dropdown-item text-primary fw-medium small">View all alerts</router-link>
              </li>
            </ul>
          </div>

          <!-- Profile Dropdown -->
          <div class="dropdown">
            <button class="btn btn-link text-decoration-none text-dark d-flex align-items-center gap-2 p-0 dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
              <img :src="currentUser?.avatar" alt="Avatar" class="rounded-circle shadow-sm" style="width: 38px; height: 38px; object-fit: cover;">
              <span class="d-none d-md-inline fw-semibold fs-7">{{ currentUser?.name }}</span>
            </button>
            <ul class="dropdown-menu dropdown-menu-end shadow border-0 mt-2">
              <li class="px-3 py-2 border-bottom">
                <p class="mb-0 fw-bold">{{ currentUser?.name }}</p>
                <small class="text-muted">{{ currentUser?.email }}</small>
              </li>
              <li>
                <router-link class="dropdown-item" :to="{ name: 'tenant-profile' }">
                  <i class="bi bi-person me-2"></i>My Profile
                </router-link>
              </li>
              <li>
                <router-link class="dropdown-item" :to="{ name: 'tenant-property' }">
                  <i class="bi bi-house-door me-2"></i>My Property
                </router-link>
              </li>
              <li><hr class="dropdown-divider"></li>
              <li>
                <button class="dropdown-item text-danger" @click="handleLogout">
                  <i class="bi bi-box-arrow-right me-2"></i>Log Out
                </button>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <!-- Main Body -->
      <main class="portal-body">
        <router-view v-slot="{ Component }">
          <transition name="fade-slide" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<style scoped>
.text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}

.fs-7 {
  font-size: 0.875rem;
}

/* Slide fade transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.2s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
