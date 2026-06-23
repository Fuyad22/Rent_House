<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'

const authStore = useAuthStore()
const rentStore = useRentStore()

const currentUser = computed(() => authStore.currentUser)

const myNotifications = computed(() => {
  if (!currentUser.value) return []
  return [...rentStore.getNotificationsForTenant(currentUser.value.id)].sort((a, b) => new Date(b.date) - new Date(a.date))
})

const handleMarkAsRead = (id) => {
  rentStore.markNotificationRead(id)
}
</script>

<template>
  <div class="tenant-notifications text-start animate-fade-in">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">My Notifications</h3>
      <p class="text-muted small mb-0">View building-wide announcements, safety notices, and customized invoice alerts.</p>
    </div>

    <!-- Notifications List -->
    <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
      <div class="d-flex flex-column gap-3">
        <div v-if="myNotifications.length === 0" class="py-5 text-center text-muted">
          <i class="bi bi-bell-slash fs-3 mb-2 d-block"></i>
          No notifications or system alerts.
        </div>
        
        <div 
          v-for="notif in myNotifications" 
          :key="notif.id" 
          @click="handleMarkAsRead(notif.id)"
          :class="['p-3 border rounded-3 cursor-pointer position-relative transition-all', 
            notif.read ? 'bg-light text-secondary' : 'bg-primary-light border-primary-light-subtle']"
        >
          <!-- Unread indicator dot -->
          <span v-if="!notif.read" class="position-absolute top-3 end-3 translate-middle p-1.5 bg-danger border border-light rounded-circle" style="margin-right: -5px; margin-top: 5px;">
            <span class="visually-hidden">New Alert</span>
          </span>

          <h6 class="fw-bold mb-1 pe-5" :class="notif.read ? 'text-dark opacity-75' : 'text-dark'">
            {{ notif.title }}
          </h6>
          <small class="text-muted d-block mb-2">
            <i class="bi bi-clock me-1"></i> Received: {{ notif.date }}
          </small>
          <p class="mb-0 small lh-base text-break">{{ notif.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}
.bg-primary-light {
  background-color: rgba(13, 110, 253, 0.05) !important;
}
.border-primary-light-subtle {
  border-color: rgba(13, 110, 253, 0.15) !important;
}
.transition-all {
  transition: all 0.2s ease;
}
.transition-all:hover {
  transform: scale(1.005);
}
.top-3 {
  top: 1rem;
}
.end-3 {
  right: 1rem;
}
</style>
