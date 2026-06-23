<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'

const authStore = useAuthStore()
const rentStore = useRentStore()

const name = ref('')
const email = ref('')
const phone = ref('')
const avatar = ref('')
const successMsg = ref(false)

const currentUser = computed(() => authStore.currentUser)

// Get active lease details
const activeLease = computed(() => {
  if (!currentUser.value) return null
  return rentStore.getLeaseByTenantId(currentUser.value.id)
})

onMounted(() => {
  const u = currentUser.value
  if (u) {
    name.value = u.name
    email.value = u.email
    phone.value = u.phone || ''
    avatar.value = u.avatar || ''
  }
})

const handleAvatarUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      avatar.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const handleSave = () => {
  if (!name.value || !email.value) {
    alert('Please fill out name and email!')
    return
  }

  const updatedProfile = {
    name: name.value,
    email: email.value,
    phone: phone.value,
    avatar: avatar.value
  }

  authStore.updateProfile(updatedProfile)
  successMsg.value = true

  setTimeout(() => {
    successMsg.value = false
  }, 4000)
}
</script>

<template>
  <div class="tenant-profile text-start animate-fade-in">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">My Tenant Profile</h3>
      <p class="text-muted small mb-0">Update your personal contact card, view lease schedules, and upload avatars.</p>
    </div>

    <!-- Alert success -->
    <div v-if="successMsg" class="alert alert-success border-0 rounded-3 p-3 mb-4 animate-fade-in" role="alert">
      <h6 class="alert-heading fw-bold d-flex align-items-center gap-2 mb-1">
        <i class="bi bi-check-circle-fill text-success fs-5"></i> Profile Saved!
      </h6>
      <p class="mb-0 small text-success">
        Your tenant credentials have been updated.
      </p>
    </div>

    <!-- Card Wrapper -->
    <div class="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
      <form @submit.prevent="handleSave">
        <div class="row g-4">
          <!-- Avatar Preview and details -->
          <div class="col-12 col-md-3 d-flex flex-column align-items-center justify-content-center border-end border-light pr-md-4">
            <img 
              :src="avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'" 
              alt="Avatar" 
              class="rounded-circle shadow mb-3 border border-3 border-light" 
              style="width: 120px; height: 120px; object-fit: cover;"
            >
            <span class="fw-bold text-dark mb-1">{{ name }}</span>
            <span class="badge bg-primary rounded-pill px-3 py-1 mb-2">Resident Tenant</span>
            <label class="btn btn-outline-primary btn-sm rounded-pill px-3 mb-3">
              <i class="bi bi-camera me-1"></i> Change Photo
              <input type="file" @change="handleAvatarUpload" accept="image/*" class="d-none">
            </label>
            
            <!-- Read-only property details -->
            <div class="w-100 text-center bg-light p-2.5 rounded-3 border">
              <small class="text-muted d-block" style="font-size: 0.725rem;">Assigned Unit</small>
              <strong class="text-dark d-block" style="font-size: 0.85rem;">{{ currentUser?.flatNo }}</strong>
              <small class="text-muted d-block mt-1" style="font-size: 0.725rem;">Building</small>
              <strong class="text-secondary d-block" style="font-size: 0.8rem;">{{ currentUser?.propertyName }}</strong>
            </div>
          </div>

          <!-- Fields -->
          <div class="col-12 col-md-9 text-start">
            <h5 class="fw-bold text-dark mb-4">Personal Details</h5>
            <div class="row g-3 mb-4">
              <!-- Full Name -->
              <div class="col-12 col-md-6">
                <label class="form-label fw-semibold small text-muted">Full Name</label>
                <input 
                  v-model="name" 
                  type="text" 
                  class="form-control rounded-pill border-light-subtle ps-3" 
                  required
                >
              </div>

              <!-- Email -->
              <div class="col-12 col-md-6">
                <label class="form-label fw-semibold small text-muted">Email Address</label>
                <input 
                  v-model="email" 
                  type="email" 
                  class="form-control rounded-pill border-light-subtle ps-3" 
                  required
                >
              </div>

              <!-- Phone -->
              <div class="col-12 col-md-6">
                <label class="form-label fw-semibold small text-muted">Phone Number</label>
                <input 
                  v-model="phone" 
                  type="tel" 
                  class="form-control rounded-pill border-light-subtle ps-3"
                >
              </div>

              <!-- Avatar Link -->
              <div class="col-12">
                <label class="form-label fw-semibold small text-muted">Avatar Image Link</label>
                <input 
                  v-model="avatar" 
                  type="url" 
                  class="form-control rounded-pill border-light-subtle ps-3"
                >
              </div>
            </div>

            <!-- Lease agreement info (Read-only) -->
            <h5 class="fw-bold text-dark mb-3 pt-3 border-top">Lease Coordinates</h5>
            <div class="row g-3 text-secondary mb-4">
              <div class="col-6 col-md-4">
                <small class="text-muted d-block">Start Date</small>
                <strong class="text-dark">{{ activeLease?.startDate || '—' }}</strong>
              </div>
              <div class="col-6 col-md-4">
                <small class="text-muted d-block">End Date</small>
                <strong class="text-dark">{{ activeLease?.endDate || '—' }}</strong>
              </div>
              <div class="col-6 col-md-4">
                <small class="text-muted d-block">Billing rate</small>
                <strong class="text-dark">৳ {{ activeLease?.rentAmount || 0 }} / mo</strong>
              </div>
            </div>

            <hr class="my-4 opacity-25">

            <button type="submit" class="btn btn-primary rounded-pill px-4 py-2.5 fw-semibold btn-glow-primary">
              <i class="bi bi-save me-1.5"></i> Save Profile
            </button>
          </div>
        </div>
      </form>
    </div>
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
.p-2\.5 {
  padding: 0.625rem;
}
</style>
