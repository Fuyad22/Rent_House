<script setup>
import { computed } from 'vue'

const props = defineProps({
  property: {
    type: Object,
    required: true
  }
})

// Format currency
const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}
</script>

<template>
  <div class="card premium-card h-100 overflow-hidden d-flex flex-column animate-fade-in">
    <!-- Image with hover zoom -->
    <div class="zoom-img-container position-relative" style="height: 200px;">
      <img :src="property.image" :alt="property.name" class="w-100 h-100 object-cover zoom-img">
      <!-- Property Type Badge -->
      <span class="position-absolute top-3 start-3 badge bg-dark text-white opacity-90 fs-8 fw-semibold px-2.5 py-1.5 rounded-pill shadow-sm">
        {{ property.type }}
      </span>
      <!-- Rent Rate Badge -->
      <span class="position-absolute bottom-3 end-3 badge bg-primary text-white fs-6 fw-bold px-3 py-2 rounded shadow-sm">
        {{ formatRent(property.rent) }} <small class="fs-8 fw-normal">/mo</small>
      </span>
    </div>

    <!-- Details -->
    <div class="card-body d-flex flex-column p-4">
      <h5 class="card-title fw-bold mb-1 text-dark text-truncate">{{ property.name }}</h5>
      <p class="text-muted small mb-3 d-flex align-items-center gap-1">
        <i class="bi bi-geo-alt-fill text-danger"></i> {{ property.location }}
      </p>
      
      <p class="card-text text-muted small text-truncate-3 mb-3">
        {{ property.description }}
      </p>

      <!-- Amenities indicators -->
      <div class="d-flex flex-wrap gap-1.5 mb-4 mt-auto">
        <span 
          v-for="amenity in property.amenities.slice(0, 3)" 
          :key="amenity" 
          class="badge bg-light text-secondary border px-2 py-1 small rounded-pill fw-medium"
          style="font-size: 0.75rem;"
        >
          <i :class="{
            'bi bi-wifi': amenity === 'WiFi',
            'bi bi-arrow-up-square': amenity === 'Lift',
            'bi bi-shield-check': amenity === '24/7 Security' || amenity === 'CCTV',
            'bi bi-p-circle': amenity === 'Parking' || amenity === 'Garage',
            'bi bi-lightning-charge': amenity === 'Generator',
            'bi bi-activity': amenity === 'Gym',
            'bi bi-droplet': amenity === 'Swimming Pool',
            'bi bi-house': !['WiFi', 'Lift', '24/7 Security', 'CCTV', 'Parking', 'Garage', 'Generator', 'Gym', 'Swimming Pool'].includes(amenity)
          }" class="me-1"></i>
          {{ amenity }}
        </span>
        <span v-if="property.amenities.length > 3" class="badge bg-light text-secondary border px-2 py-1 small rounded-pill fw-medium" style="font-size: 0.75rem;">
          +{{ property.amenities.length - 3 }} more
        </span>
      </div>

      <!-- Action -->
      <div class="d-flex gap-2">
        <router-link 
          :to="{ name: 'property-details', params: { id: property.id } }" 
          class="btn btn-outline-primary w-100 fw-semibold rounded-pill py-2 btn-glow-primary"
        >
          Explore Details
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.object-cover {
  object-fit: cover;
}

.top-3 {
  top: 1rem;
}
.start-3 {
  left: 1rem;
}
.bottom-3 {
  bottom: 1rem;
}
.end-3 {
  right: 1rem;
}

.fs-8 {
  font-size: 0.75rem;
}

.gap-1\.5 {
  gap: 0.375rem;
}

.text-truncate-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}
</style>
