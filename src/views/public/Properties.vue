<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useRentStore } from '@/store/rentStore'
import PropertyCard from '@/components/PropertyCard.vue'

const route = useRoute()
const rentStore = useRentStore()

// Filter State Variables
const filterLocation = ref('')
const filterType = ref('')
const filterMinPrice = ref('')
const filterMaxPrice = ref('')
const filterAmenities = ref([])

const availableAmenities = ['WiFi', 'Lift', 'Generator', '24/7 Security', 'Parking', 'Gym', 'Swimming Pool']

// Pre-fill from Home search queries
onMounted(() => {
  if (route.query.location) {
    filterLocation.value = route.query.location
  }
  if (route.query.type) {
    filterType.value = route.query.type
  }
})

// Unique Types list
const propertyTypes = computed(() => {
  const types = rentStore.properties.map(p => p.type)
  return [...new Set(types)]
})

// Filtered Properties Computation
const filteredProperties = computed(() => {
  return rentStore.properties.filter(p => {
    // 1. Location match
    if (filterLocation.value.trim() !== '') {
      const locQuery = filterLocation.value.toLowerCase().trim()
      const inName = p.name.toLowerCase().includes(locQuery)
      const inLoc = p.location.toLowerCase().includes(locQuery)
      if (!inName && !inLoc) return false
    }

    // 2. Type match
    if (filterType.value !== '') {
      if (p.type !== filterType.value) return false
    }

    // 3. Min Price match
    if (filterMinPrice.value !== '' && filterMinPrice.value !== null) {
      if (p.rent < Number(filterMinPrice.value)) return false
    }

    // 4. Max Price match
    if (filterMaxPrice.value !== '' && filterMaxPrice.value !== null) {
      if (p.rent > Number(filterMaxPrice.value)) return false
    }

    // 5. Amenities match
    if (filterAmenities.value.length > 0) {
      const hasAll = filterAmenities.value.every(amenity => p.amenities.includes(amenity))
      if (!hasAll) return false
    }

    return true
  })
})

const clearFilters = () => {
  filterLocation.value = ''
  filterType.value = ''
  filterMinPrice.value = ''
  filterMaxPrice.value = ''
  filterAmenities.value = []
}
</script>

<template>
  <div class="properties-view py-5 bg-light-subtle">
    <div class="container">
      <div class="text-center mb-5 animate-fade-in">
        <span class="text-primary fw-bold text-uppercase small tracking-wider">Catalog</span>
        <h2 class="fw-bold text-dark mt-1">Explore Available Rentals</h2>
        <p class="text-muted small mx-auto" style="max-width: 500px;">Use the search panel to filter rental units in your target areas.</p>
      </div>

      <div class="row g-4">
        <!-- Sidebar Filter Panel -->
        <div class="col-12 col-lg-4 col-xl-3">
          <div class="card border-0 shadow-sm rounded-4 p-4 sticky-top bg-white" style="top: 100px;">
            <div class="d-flex justify-content-between align-items-center mb-4">
              <h5 class="fw-bold text-dark mb-0">
                <i class="bi bi-funnel-fill text-primary me-1"></i> Filter By
              </h5>
              <button @click="clearFilters" class="btn btn-link btn-sm text-decoration-none text-muted p-0">Clear all</button>
            </div>

            <!-- Location -->
            <div class="mb-3 text-start">
              <label class="form-label fw-semibold small text-muted">Location Keyword</label>
              <input 
                v-model="filterLocation" 
                type="text" 
                class="form-control rounded-pill border-light-subtle ps-3" 
                placeholder="Search Dhaka, Gulshan..."
              >
            </div>

            <!-- Property Type -->
            <div class="mb-3 text-start">
              <label class="form-label fw-semibold small text-muted">Accommodation Type</label>
              <select v-model="filterType" class="form-select rounded-pill border-light-subtle">
                <option value="">Any Type</option>
                <option v-for="t in propertyTypes" :key="t" :value="t">{{ t }}</option>
              </select>
            </div>

            <!-- Rent Budget Range -->
            <div class="mb-3 text-start">
              <label class="form-label fw-semibold small text-muted">Monthly Rent (৳)</label>
              <div class="row g-2">
                <div class="col-6">
                  <input 
                    v-model="filterMinPrice" 
                    type="number" 
                    class="form-control rounded-pill border-light-subtle ps-3 text-center" 
                    placeholder="Min"
                  >
                </div>
                <div class="col-6">
                  <input 
                    v-model="filterMaxPrice" 
                    type="number" 
                    class="form-control rounded-pill border-light-subtle ps-3 text-center" 
                    placeholder="Max"
                  >
                </div>
              </div>
            </div>

            <!-- Amenities -->
            <div class="mb-2 text-start">
              <label class="form-label fw-semibold small text-muted">Facilities Included</label>
              <div class="d-flex flex-column gap-2 ps-1">
                <div v-for="amenity in availableAmenities" :key="amenity" class="form-check">
                  <input 
                    v-model="filterAmenities" 
                    :value="amenity" 
                    type="checkbox" 
                    class="form-check-input" 
                    :id="`chk-${amenity}`"
                  >
                  <label class="form-check-label small" :for="`chk-${amenity}`">
                    {{ amenity }}
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Catalog Grid List -->
        <div class="col-12 col-lg-8 col-xl-9">
          <!-- Total Count Display -->
          <div class="d-flex justify-content-between align-items-center mb-4 px-2">
            <span class="text-muted small">
              Found <strong class="text-dark">{{ filteredProperties.length }}</strong> accommodations matching options
            </span>
          </div>

          <!-- Empty Catalog -->
          <div v-if="filteredProperties.length === 0" class="card border-0 shadow-sm p-5 text-center rounded-4 bg-white animate-fade-in">
            <i class="bi bi-search-heart text-muted display-3 mb-3"></i>
            <h4 class="fw-bold text-dark">No Properties Match Filters</h4>
            <p class="text-muted small mb-4 mx-auto" style="max-width: 400px;">
              Try clearing your keywords or relaxing your budget range to locate active apartments.
            </p>
            <button @click="clearFilters" class="btn btn-primary rounded-pill px-4 btn-glow-primary">Reset Options</button>
          </div>

          <!-- Property Grid -->
          <div class="row g-4" v-else>
            <div 
              v-for="property in filteredProperties" 
              :key="property.id" 
              class="col-12 col-md-6 col-xl-4 animate-fade-in"
            >
              <PropertyCard :property="property" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sticky-top {
  z-index: 99;
}
.bg-light-subtle {
  background-color: #f8fafc !important;
}
.tracking-wider {
  letter-spacing: 0.05em;
}
.form-check-input:checked {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}
</style>
