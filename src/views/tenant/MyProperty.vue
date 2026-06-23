<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'

const authStore = useAuthStore()
const rentStore = useRentStore()

const currentUser = computed(() => authStore.currentUser)

const property = computed(() => {
  if (!currentUser.value) return null
  return rentStore.getPropertyById(currentUser.value.propertyId)
})

const unit = computed(() => {
  if (!currentUser.value) return null
  return rentStore.getUnitById(currentUser.value.unitId)
})

const msgText = ref('')
const msgSuccess = ref(false)

const handleSendMessage = () => {
  if (!msgText.value.trim()) {
    alert('Please enter a message!')
    return
  }

  // Simulating message transmission
  msgSuccess.value = true
  msgText.value = ''

  setTimeout(() => {
    msgSuccess.value = false
  }, 4000)
}
</script>

<template>
  <div class="tenant-my-property text-start animate-fade-in" v-if="property">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">My Accommodations</h3>
      <p class="text-muted small mb-0">Overview of your assigned building specs, active rules handbook, and letting contacts.</p>
    </div>

    <div class="row g-4">
      <!-- Property info and handbook -->
      <div class="col-12 col-lg-8">
        <!-- Photo and Info Card -->
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4 bg-white">
          <div style="height: 260px; overflow: hidden;">
            <img :src="property.image" :alt="property.name" class="w-100 h-100 object-cover">
          </div>
          <div class="card-body p-4">
            <span class="badge bg-primary rounded-pill px-3 py-1.5 fw-semibold mb-2">{{ property.type }}</span>
            <h4 class="fw-bold text-dark mb-1">{{ property.name }}</h4>
            <p class="text-muted small mb-3"><i class="bi bi-geo-alt-fill text-danger me-1"></i> Address: {{ property.location }}</p>
            <p class="text-muted small lh-relaxed">{{ property.description }}</p>
            
            <hr class="my-3 opacity-25">
            
            <h6 class="fw-bold text-dark mb-3">Unit Details</h6>
            <div class="row g-3">
              <div class="col-6 col-md-4">
                <small class="text-muted d-block">Flat / Room</small>
                <strong class="text-dark">{{ unit?.name }}</strong>
              </div>
              <div class="col-6 col-md-4">
                <small class="text-muted d-block">Standard Rent</small>
                <strong class="text-dark">৳ {{ unit?.rent }} / mo</strong>
              </div>
              <div class="col-6 col-md-4">
                <small class="text-muted d-block">Facilities Status</small>
                <strong class="text-success">Verified Active</strong>
              </div>
            </div>
          </div>
        </div>

        <!-- Rules Handbook -->
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <h5 class="fw-bold text-dark mb-3">Building Rules & Tenancy Handbook</h5>
          <p class="text-muted small mb-4">Please abide by the building guidelines to ensure a harmonious environment for all residents.</p>
          
          <div class="list-group list-group-flush border-top">
            <div class="list-group-item d-flex gap-3 align-items-start py-3 px-0 border-bottom">
              <i class="bi bi-volume-mute-fill text-danger fs-4"></i>
              <div>
                <h6 class="fw-bold mb-1">Quiet Hours Policy</h6>
                <p class="text-muted small mb-0">Noise should be kept to a minimum from 10:00 PM to 07:00 AM daily. No loud speaker music or loud guest gatherings during these hours.</p>
              </div>
            </div>

            <div class="list-group-item d-flex gap-3 align-items-start py-3 px-0 border-bottom">
              <i class="bi bi-trash-fill text-success fs-4"></i>
              <div>
                <h6 class="fw-bold mb-1">Waste Disposal & Cleanliness</h6>
                <p class="text-muted small mb-0">Please place trash bags in designated building bins near the ground floor parking area. Garbage collections happen daily at 08:00 AM.</p>
              </div>
            </div>

            <div class="list-group-item d-flex gap-3 align-items-start py-3 px-0 border-bottom">
              <i class="bi bi-people-fill text-primary fs-4"></i>
              <div>
                <h6 class="fw-bold mb-1">Guest Regulations</h6>
                <p class="text-muted small mb-0">Overnight guests are allowed with prior verbal notification. Tenants are responsible for the code of conduct of their guests inside the premises.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Landlord contact and direct message -->
      <div class="col-12 col-lg-4">
        <!-- Representative info -->
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white mb-4">
          <h5 class="fw-bold text-dark mb-3">Property Representative</h5>
          <div class="d-flex align-items-center gap-3 mb-4">
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80" alt="Agent" class="rounded-circle shadow-sm" style="width: 50px; height: 50px; object-fit: cover;">
            <div>
              <h6 class="fw-bold mb-0">Imran Hossain</h6>
              <small class="text-muted">Chief Letting Officer</small>
            </div>
          </div>
          
          <ul class="list-unstyled d-flex flex-column gap-2 small text-muted mb-0">
            <li class="d-flex align-items-center gap-2"><i class="bi bi-telephone text-primary"></i> +880 1700-112233</li>
            <li class="d-flex align-items-center gap-2"><i class="bi bi-envelope text-primary"></i> letting@renthouse.edu</li>
            <li class="d-flex align-items-center gap-2"><i class="bi bi-clock text-primary"></i> Response: 9 AM - 5 PM</li>
          </ul>
        </div>

        <!-- Direct Message Form -->
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white text-start">
          <h5 class="fw-bold text-dark mb-2">Message Letting Office</h5>
          <p class="text-muted small mb-4">Send a direct instant message regarding rules or rules complaints.</p>

          <div v-if="msgSuccess" class="alert alert-success border-0 rounded-3 p-2.5 mb-3 small" role="alert">
            <i class="bi bi-check-circle-fill text-success me-1"></i> Message successfully sent!
          </div>

          <form @submit.prevent="handleSendMessage">
            <div class="mb-3">
              <textarea 
                v-model="msgText" 
                rows="4" 
                class="form-control rounded-4 border-light-subtle ps-3 pt-3" 
                placeholder="Type query or comments..."
                required
              ></textarea>
            </div>
            <button type="submit" class="btn btn-primary rounded-pill w-100 fw-semibold btn-glow-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
  <div class="py-5 text-center text-muted" v-else>
    <i class="bi bi-exclamation-triangle fs-3 mb-2 d-block"></i>
    Please register or assign a property to view specifications.
  </div>
</template>

<style scoped>
.object-cover {
  object-fit: cover;
}
.lh-relaxed {
  line-height: 1.6;
}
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
