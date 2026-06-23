<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/store/authStore'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

const handleLogin = async () => {
  if (!email.value || !password.value) {
    errorMessage.value = 'Please provide both email and password.'
    return
  }

  isSubmitting.value = true
  errorMessage.value = ''
  
  // Simulate network latency (200ms)
  await new Promise(resolve => setTimeout(resolve, 200))
  
  const res = authStore.login(email.value, password.value)
  isSubmitting.value = false

  if (res.success) {
    const redirectPath = route.query.redirect || (res.role === 'admin' ? '/admin/dashboard' : '/tenant/dashboard')
    router.push(redirectPath)
  } else {
    errorMessage.value = res.message || 'Invalid credentials. Try again.'
  }
}

// Demo quick login helper
const quickLogin = (role) => {
  if (role === 'admin') {
    email.value = 'admin@renthouse.com'
    password.value = 'admin123'
  } else if (role === 'tenant') {
    email.value = 'tenant@renthouse.com'
    password.value = 'tenant123'
  }
  handleLogin()
}
</script>

<template>
  <div class="text-start">
    <h4 class="fw-bold text-dark text-center mb-1">Access Account</h4>
    <p class="text-muted text-center small mb-4">Enter credentials or select a demo account below.</p>

    <!-- Error Message Alert -->
    <div v-if="errorMessage" class="alert alert-danger border-0 rounded-3 py-2 px-3 mb-3 small d-flex align-items-center gap-2 animate-fade-in" role="alert">
      <i class="bi bi-exclamation-octagon-fill text-danger fs-6"></i>
      <span class="text-danger">{{ errorMessage }}</span>
    </div>

    <form @submit.prevent="handleLogin">
      <!-- Email -->
      <div class="mb-3">
        <label class="form-label small fw-semibold text-secondary">Email Address</label>
        <div class="position-relative">
          <span class="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
            <i class="bi bi-envelope"></i>
          </span>
          <input 
            v-model="email"
            type="email" 
            class="form-control rounded-pill ps-5 border-light-subtle" 
            placeholder="name@example.com"
            required
          >
        </div>
      </div>

      <!-- Password -->
      <div class="mb-4">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <label class="form-label small fw-semibold text-secondary mb-0">Password</label>
          <a href="#" class="text-primary small text-decoration-none" @click.prevent="alert('Demo passwords are admin123 and tenant123')">Forgot?</a>
        </div>
        <div class="position-relative">
          <span class="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
            <i class="bi bi-lock"></i>
          </span>
          <input 
            v-model="password"
            type="password" 
            class="form-control rounded-pill ps-5 border-light-subtle" 
            placeholder="••••••••"
            required
          >
        </div>
      </div>

      <!-- Submit button -->
      <button 
        type="submit" 
        class="btn btn-primary w-100 rounded-pill py-2.5 fw-semibold mb-4 btn-glow-primary"
        :disabled="isSubmitting"
      >
        <span v-if="isSubmitting" class="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
        Sign In
      </button>

      <!-- Divider for Demo shortcuts -->
      <div class="position-relative text-center my-4">
        <hr class="text-muted opacity-25">
        <span class="position-absolute top-50 start-50 translate-middle bg-white px-2 text-muted small" style="font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.05em;">
          Demo Shortcuts
        </span>
      </div>

      <!-- Demo shortcuts -->
      <div class="row g-2 mb-3">
        <div class="col-6">
          <button 
            type="button" 
            @click="quickLogin('admin')" 
            class="btn btn-outline-dark w-100 rounded-pill py-2 small fw-semibold d-flex align-items-center justify-content-center gap-1.5"
            style="font-size: 0.775rem;"
          >
            <i class="bi bi-shield-lock text-primary"></i> As Admin
          </button>
        </div>
        <div class="col-6">
          <button 
            type="button" 
            @click="quickLogin('tenant')" 
            class="btn btn-outline-dark w-100 rounded-pill py-2 small fw-semibold d-flex align-items-center justify-content-center gap-1.5"
            style="font-size: 0.775rem;"
          >
            <i class="bi bi-people text-success"></i> As Tenant
          </button>
        </div>
      </div>

      <p class="text-center text-muted small mb-0 mt-4">
        Don't have an account? 
        <router-link :to="{ name: 'register' }" class="text-primary fw-semibold text-decoration-none">Create account</router-link>
      </p>
    </form>
  </div>
</template>

<style scoped>
.form-control {
  background-color: #f8fafc;
}
.form-control:focus {
  background-color: #ffffff;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
.gap-1\.5 {
  gap: 0.375rem;
}
</style>
