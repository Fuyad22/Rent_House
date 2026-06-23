<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRentStore } from '@/store/rentStore'

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const route = useRoute()
const router = useRouter()
const rentStore = useRentStore()

const property = computed(() => rentStore.getPropertyById(props.id))

// Back navigation
const goBack = () => {
  router.push({ name: 'properties' })
}

// Get units inside this property
const propertyUnits = computed(() => {
  return rentStore.units.filter(u => u.propertyId === props.id)
})

// Booking/Application State
const applicantName = ref('')
const applicantEmail = ref('')
const applicantPhone = ref('')
const selectedUnitId = ref('')
const bookingSuccess = ref(false)

const handleApply = () => {
  if (!applicantName.value || !applicantEmail.value || !applicantPhone.value || !selectedUnitId.value) {
    alert('Please fill out all fields and select a flat!')
    return
  }
  
  // In a real application, this would dispatch to a service. Here we simulate success.
  bookingSuccess.value = true
  
  // Clear fields
  applicantName.value = ''
  applicantEmail.value = ''
  applicantPhone.value = ''
  selectedUnitId.value = ''
  
  setTimeout(() => {
    bookingSuccess.value = false
  }, 6000)
}

// Format currency helper
const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}
</script>

<template>
  <div class="property-details-view py-5 bg-light-subtle" v-if="property">
    <div class="container animate-fade-in">
      <!-- Back Button & Breadcrumbs -->
      <button @click="goBack" class="btn btn-link text-decoration-none text-muted p-0 mb-4">
        <i class="bi bi-arrow-left me-1"></i> Back to Catalog
      </button>

      <div class="row g-4">
        <!-- Main Info and Description Column -->
        <div class="col-12 col-lg-8">
          <!-- Property Title Block -->
          <div class="mb-4 text-start">
            <span class="badge bg-primary-subtle text-primary border border-primary px-2.5 py-1.5 rounded-pill fw-semibold mb-2">
              {{ property.type }}
            </span>
            <h1 class="fw-bold text-dark lh-sm mb-2">{{ property.name }}</h1>
            <p class="text-muted d-flex align-items-center gap-1 mb-0">
              <i class="bi bi-geo-alt-fill text-danger"></i> {{ property.location }}
            </p>
          </div>

          <!-- Hero Image Cover -->
          <div class="rounded-4 overflow-hidden shadow-sm mb-4 border" style="height: 400px;">
            <img :src="property.image" :alt="property.name" class="w-100 h-100 object-cover">
          </div>

          <!-- Details / Amenity Grid -->
          <div class="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white text-start">
            <h5 class="fw-bold text-dark mb-3">Key Details & Amenities</h5>
            <div class="row g-3 mb-4">
              <div class="col-6 col-md-3">
                <div class="bg-light p-3 rounded text-center">
                  <small class="text-muted d-block mb-1">Monthly Rent</small>
                  <strong class="text-primary fs-5">{{ formatRent(property.rent) }}</strong>
                </div>
              </div>
              <div class="col-6 col-md-3">
                <div class="bg-light p-3 rounded text-center">
                  <small class="text-muted d-block mb-1">Total Units</small>
                  <strong class="text-dark fs-5">{{ property.unitsCount }} Flats</strong>
                </div>
              </div>
              <div class="col-6 col-md-3">
                <div class="bg-light p-3 rounded text-center">
                  <small class="text-muted d-block mb-1">Available Units</small>
                  <strong class="text-success fs-5">{{ property.availableUnits }} Vacant</strong>
                </div>
              </div>
              <div class="col-6 col-md-3">
                <div class="bg-light p-3 rounded text-center">
                  <small class="text-muted d-block mb-1">Assigned Support</small>
                  <strong class="text-secondary fs-6">24/7 Crew</strong>
                </div>
              </div>
            </div>

            <!-- Detailed Description -->
            <h6 class="fw-bold text-dark mb-2">Description</h6>
            <p class="text-muted small mb-4 lh-relaxed">
              {{ property.description }} These premium accommodations come with extensive community amenities and high-speed fiber internet infrastructure. Excellent security protocols ensure safe student tenancy. Ideal location providing short commuting distances to major universities and retail markets.
            </p>

            <!-- Amenities Badges List -->
            <h6 class="fw-bold text-dark mb-3">Facilities Provided</h6>
            <div class="d-flex flex-wrap gap-2">
              <span v-for="amenity in property.amenities" :key="amenity" class="badge bg-light text-dark border px-3 py-2 rounded-pill fw-medium fs-8">
                <i :class="{
                  'bi bi-wifi text-primary': amenity === 'WiFi',
                  'bi bi-arrow-up-square text-primary': amenity === 'Lift',
                  'bi bi-shield-check text-primary': amenity === '24/7 Security' || amenity === 'CCTV',
                  'bi bi-p-circle text-primary': amenity === 'Parking' || amenity === 'Garage',
                  'bi bi-lightning-charge text-primary': amenity === 'Generator',
                  'bi bi-activity text-primary': amenity === 'Gym',
                  'bi bi-droplet text-primary': amenity === 'Swimming Pool',
                  'bi bi-check-circle text-primary': !['WiFi', 'Lift', '24/7 Security', 'CCTV', 'Parking', 'Garage', 'Generator', 'Gym', 'Swimming Pool'].includes(amenity)
                }" class="me-1.5"></i>
                {{ amenity }}
              </span>
            </div>
          </div>

          <!-- Units Directory -->
          <div class="card border-0 shadow-sm rounded-4 p-4 bg-white text-start">
            <h5 class="fw-bold text-dark mb-3">Flats Inventory Directory</h5>
            <p class="text-muted small mb-3">Below is a breakdown of individual units inside this building and occupancy.</p>
            
            <div class="list-group list-group-flush border-top">
              <div v-if="propertyUnits.length === 0" class="py-4 text-center text-muted">
                No individual flats details recorded for this building.
              </div>
              <div v-for="unit in propertyUnits" :key="unit.id" class="list-group-item d-flex justify-content-between align-items-center py-3 px-0 border-bottom">
                <div>
                  <h6 class="fw-bold text-dark mb-0">{{ unit.name }}</h6>
                  <small class="text-muted">Standard rate: {{ formatRent(unit.rent) }}/mo</small>
                </div>
                <div>
                  <span :class="['badge rounded-pill px-3 py-1.5 fw-semibold', unit.status === 'Vacant' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger']">
                    {{ unit.status }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Booking/Tour Action Column -->
        <div class="col-12 col-lg-4">
          <!-- Application Form -->
          <div class="card border-0 shadow-sm rounded-4 p-4 bg-white mb-4 text-start sticky-top" style="top: 100px;">
            <h5 class="fw-bold text-dark mb-2">Book a Tour / Apply</h5>
            <p class="text-muted small mb-4">Submit your coordinates. Our support agent will call back to schedule inspections.</p>
            
            <!-- Success Message -->
            <div v-if="bookingSuccess" class="alert alert-success border-0 rounded-3 p-3 mb-4 text-start animate-fade-in" role="alert">
              <h6 class="alert-heading fw-bold d-flex align-items-center gap-2 mb-1">
                <i class="bi bi-check-circle-fill text-success fs-5"></i> Application Filed!
              </h6>
              <p class="mb-0 small text-success">
                Thank you! We've recorded your booking request. An agent will contact you shortly.
              </p>
            </div>

            <form @submit.prevent="handleApply">
              <!-- Name -->
              <div class="mb-3">
                <label class="form-label fw-semibold small text-muted">Your Name</label>
                <input 
                  v-model="applicantName" 
                  type="text" 
                  class="form-control rounded-pill border-light-subtle ps-3" 
                  placeholder="e.g. Fahim Anjum" 
                  required
                >
              </div>

              <!-- Email -->
              <div class="mb-3">
                <label class="form-label fw-semibold small text-muted">Email Address</label>
                <input 
                  v-model="applicantEmail" 
                  type="email" 
                  class="form-control rounded-pill border-light-subtle ps-3" 
                  placeholder="e.g. fahim@gmail.com" 
                  required
                >
              </div>

              <!-- Phone -->
              <div class="mb-3">
                <label class="form-label fw-semibold small text-muted">Phone Number</label>
                <input 
                  v-model="applicantPhone" 
                  type="tel" 
                  class="form-control rounded-pill border-light-subtle ps-3" 
                  placeholder="e.g. +880 1712..." 
                  required
                >
              </div>

              <!-- Unit Selector -->
              <div class="mb-4">
                <label class="form-label fw-semibold small text-muted">Target Flat/Unit</label>
                <select v-model="selectedUnitId" class="form-select rounded-pill border-light-subtle" required>
                  <option value="" disabled>Select Flat</option>
                  <option v-for="unit in propertyUnits" :key="unit.id" :value="unit.id">
                    {{ unit.name }} - ({{ formatRent(unit.rent) }})
                  </option>
                </select>
              </div>

              <button type="submit" class="btn btn-primary w-100 rounded-pill py-2.5 fw-semibold btn-glow-primary">
                Apply for Tenancy
              </button>
            </form>
          </div>

          <!-- Contact Agent Details -->
          <div class="card border-0 shadow-sm rounded-4 p-4 bg-white text-start">
            <h6 class="fw-bold text-dark mb-3">Property Representative</h6>
            <div class="d-flex align-items-center gap-3 mb-3">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80" alt="Agent" class="rounded-circle shadow-sm" style="width: 50px; height: 50px; object-fit: cover;">
              <div>
                <h6 class="fw-bold mb-0">Imran Hossain</h6>
                <small class="text-muted">Chief Letting Officer</small>
              </div>
            </div>
            <ul class="list-unstyled d-flex flex-column gap-2 small text-muted mb-0">
              <li class="d-flex align-items-center gap-2"><i class="bi bi-telephone text-primary"></i> +880 1700-112233</li>
              <li class="d-flex align-items-center gap-2"><i class="bi bi-envelope text-primary"></i> letting@renthouse.edu</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- Loading or Empty state -->
  <div class="py-5 text-center text-muted" v-else>
    <i class="bi bi-exclamation-triangle fs-3 mb-2 d-block"></i>
    Property information not found.
  </div>
</template>

<style scoped>
.object-cover {
  object-fit: cover;
}
.bg-light-subtle {
  background-color: #f8fafc !important;
}
.lh-relaxed {
  line-height: 1.6;
}
.me-1\.5 {
  margin-right: 0.375rem;
}
.fs-8 {
  font-size: 0.75rem;
}
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1) !important;
}
.bg-primary-subtle {
  background-color: rgba(13, 110, 253, 0.1) !important;
}
.sticky-top {
  z-index: 99;
}
</style>
