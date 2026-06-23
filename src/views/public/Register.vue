<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useRentStore } from '@/store/rentStore'
import { useAuthStore } from '@/store/authStore'

const router = useRouter()
const rentStore = useRentStore()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const phone = ref('')
const selectedPropertyId = ref('')
const selectedUnitId = ref('')
const isSubmitting = ref(false)
const errorMessage = ref('')

// Watch property to reset selected unit
watch(selectedPropertyId, () => {
  selectedUnitId.value = ''
})

// Get only properties that have vacant units
const propertiesWithVacancy = computed(() => {
  return rentStore.properties.filter(p => {
    const units = rentStore.units.filter(u => u.propertyId === p.id && u.status === 'Vacant')
    return units.length > 0
  })
})

// Get vacant units inside selected property
const vacantUnitsOfProperty = computed(() => {
  if (!selectedPropertyId.value) return []
  return rentStore.units.filter(u => u.propertyId === selectedPropertyId.value && u.status === 'Vacant')
})

const handleRegister = async () => {
  if (!name.value || !email.value || !phone.value || !selectedPropertyId.value || !selectedUnitId.value) {
    errorMessage.value = 'Please fill out all required details.'
    return
  }

  isSubmitting.value = true
  errorMessage.value = ''
  
  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 200))
  
  // Find selected property and unit details
  const prop = rentStore.properties.find(p => p.id === selectedPropertyId.value)
  const unit = rentStore.units.find(u => u.id === selectedUnitId.value)
  
  if (!prop || !unit) {
    errorMessage.value = 'Invalid property/unit selections.'
    isSubmitting.value = false
    return
  }
  
  // Add tenant and active lease in store
  const tenantData = {
    name: name.value,
    email: email.value,
    phone: phone.value,
    unitId: selectedUnitId.value,
    unitName: unit.name,
    propertyId: selectedPropertyId.value,
    propertyName: prop.name
  }
  
  const leaseDetails = {
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0], // 1 year lease
    rentAmount: unit.rent,
    deposit: unit.rent * 2
  }
  
  const newTenantId = rentStore.addTenant(tenantData, leaseDetails)
  isSubmitting.value = false

  // Auto login as the registered tenant
  const loginRes = authStore.login(email.value, 'tenant123')
  
  if (loginRes.success) {
    router.push('/tenant/dashboard')
  } else {
    // Fallback if login state fails
    router.push('/login')
  }
}
</script>

<template>
  <div class="text-start">
    <h4 class="fw-bold text-dark text-center mb-1">Create Tenant Account</h4>
    <p class="text-muted text-center small mb-4">Choose an available flat and assign your lease today.</p>

    <!-- Error Alerts -->
    <div v-if="errorMessage" class="alert alert-danger border-0 rounded-3 py-2 px-3 mb-3 small d-flex align-items-center gap-2 animate-fade-in" role="alert">
      <i class="bi bi-exclamation-octagon-fill text-danger fs-6"></i>
      <span class="text-danger">{{ errorMessage }}</span>
    </div>

    <form @submit.prevent="handleRegister">
      <!-- Full Name -->
      <div class="mb-3">
        <label class="form-label small fw-semibold text-secondary mb-1">Full Name</label>
        <div class="position-relative">
          <span class="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
            <i class="bi bi-person"></i>
          </span>
          <input 
            v-model="name" 
            type="text" 
            class="form-control rounded-pill ps-5 border-light-subtle" 
            placeholder="e.g. Fahim Anjum" 
            required
          >
        </div>
      </div>

      <!-- Email -->
      <div class="mb-3">
        <label class="form-label small fw-semibold text-secondary mb-1">Email Address</label>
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

      <!-- Phone -->
      <div class="mb-3">
        <label class="form-label small fw-semibold text-secondary mb-1">Phone Number</label>
        <div class="position-relative">
          <span class="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
            <i class="bi bi-telephone"></i>
          </span>
          <input 
            v-model="phone" 
            type="tel" 
            class="form-control rounded-pill ps-5 border-light-subtle" 
            placeholder="+880 17..." 
            required
          >
        </div>
      </div>

      <!-- Property Select -->
      <div class="mb-3">
        <label class="form-label small fw-semibold text-secondary mb-1">Target Property</label>
        <select v-model="selectedPropertyId" class="form-select rounded-pill border-light-subtle" required>
          <option value="" disabled>Select Property</option>
          <option v-for="p in propertiesWithVacancy" :key="p.id" :value="p.id">
            {{ p.name }} - {{ p.location }}
          </option>
        </select>
      </div>

      <!-- Unit Select -->
      <div class="mb-4" v-if="selectedPropertyId">
        <label class="form-label small fw-semibold text-secondary mb-1">Available Flat/Unit</label>
        <select v-model="selectedUnitId" class="form-select rounded-pill border-light-subtle" required>
          <option value="" disabled>Select Flat</option>
          <option v-for="u in vacantUnitsOfProperty" :key="u.id" :value="u.id">
            {{ u.name }} - (৳ {{ u.rent }}/mo)
          </option>
        </select>
      </div>

      <!-- Password warning info -->
      <div class="alert alert-info border-0 rounded-3 py-2 px-3 mb-4 small">
        <i class="bi bi-info-circle-fill text-info me-1.5 fs-6"></i>
        <span>Demo password will default to: <strong>tenant123</strong></span>
      </div>

      <button 
        type="submit" 
        class="btn btn-primary w-100 rounded-pill py-2.5 fw-semibold mb-4 btn-glow-primary"
        :disabled="isSubmitting"
      >
        <span v-if="isSubmitting" class="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
        Register Lease
      </button>

      <p class="text-center text-muted small mb-0 mt-2">
        Already have a tenant login? 
        <router-link :to="{ name: 'login' }" class="text-primary fw-semibold text-decoration-none">Sign In</router-link>
      </p>
    </form>
  </div>
</template>

<style scoped>
.form-control, .form-select {
  background-color: #f8fafc;
}
.form-control:focus, .form-select:focus {
  background-color: #ffffff;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
.bg-info-subtle {
  background-color: rgba(13, 202, 240, 0.1) !important;
}
</style>
