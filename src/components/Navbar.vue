<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/store/authStore'

const authStore = useAuthStore()
const isAuthenticated = computed(() => authStore.isAuthenticated)
const userRole = computed(() => authStore.role)
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm py-3">
    <div class="container">
      <router-link class="navbar-brand d-flex align-items-center fw-bold text-primary fs-4" :to="{ name: 'home' }">
        <i class="bi bi-house-heart-fill me-2 fs-3 text-primary animate-bounce"></i>
        Rent<span class="text-dark">House</span>
      </router-link>

      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
          <li class="nav-item">
            <router-link class="nav-link px-2 fw-medium" :to="{ name: 'home' }">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link px-2 fw-medium" :to="{ name: 'properties' }">Properties</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link px-2 fw-medium" :to="{ name: 'about' }">About Us</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link px-2 fw-medium" :to="{ name: 'contact' }">Contact</router-link>
          </li>
        </ul>

        <div class="d-flex align-items-center gap-2">
          <template v-if="isAuthenticated">
            <router-link 
              v-if="userRole === 'admin'" 
              :to="{ name: 'admin-dashboard' }" 
              class="btn btn-outline-primary fw-semibold px-4 rounded-pill btn-glow-primary"
            >
              <i class="bi bi-speedometer2 me-1"></i> Admin Panel
            </router-link>
            <router-link 
              v-else 
              :to="{ name: 'tenant-dashboard' }" 
              class="btn btn-outline-primary fw-semibold px-4 rounded-pill btn-glow-primary"
            >
              <i class="bi bi-grid-1x2-fill me-1"></i> Tenant Portal
            </router-link>
          </template>
          <template v-else>
            <router-link :to="{ name: 'login' }" class="btn btn-link text-decoration-none text-dark fw-semibold px-3">
              Sign In
            </router-link>
            <router-link :to="{ name: 'register' }" class="btn btn-primary fw-semibold px-4 rounded-pill btn-glow-primary">
              Get Started
            </router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav-link {
  color: #64748b;
  position: relative;
  transition: color 0.2s ease;
}

.nav-link:hover, .nav-link.router-link-active {
  color: var(--primary-color) !important;
}

.nav-link.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 8px;
  right: 8px;
  height: 2px;
  background-color: var(--primary-color);
  border-radius: 2px;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

.animate-bounce {
  display: inline-block;
  animation: bounce 3s infinite ease-in-out;
}
</style>
