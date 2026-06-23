<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useRentStore } from '@/store/rentStore'

const props = defineProps({
  isEdit: {
    type: Boolean,
    default: false
  },
  id: {
    type: String,
    default: ''
  }
})

const router = useRouter()
const rentStore = useRentStore()

// Form Fields State
const name = ref('')
const location = ref('')
const type = ref('Apartment Complex')
const rent = ref(15000)
const image = ref('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80')
const description = ref('')
const unitsCount = ref(4) // Generation count
const selectedAmenities = ref([])

const availableAmenities = ['WiFi', 'Lift', 'Generator', '24/7 Security', 'Parking', 'Gym', 'Swimming Pool']
const propertyTypes = ['Apartment Complex', 'Luxury Tower', 'Family Flats', 'Duplex Villa', 'Studio Apartments', 'Suburban Villa']

onMounted(() => {
  if (props.isEdit) {
    const existing = rentStore.getPropertyById(props.id)
    if (existing) {
      name.value = existing.name
      location.value = existing.location
      type.value = existing.type
      rent.value = existing.rent
      image.value = existing.image
      description.value = existing.description
      selectedAmenities.value = [...existing.amenities]
    } else {
      alert('Property not found!')
      router.push({ name: 'admin-properties' })
    }
  }
})

const titleText = computed(() => props.isEdit ? 'Edit Property Profile' : 'Add New Property Complex')

const handleSubmit = () => {
  if (!name.value || !location.value || !rent.value || !description.value) {
    alert('Please fill out all required fields!')
    return
  }

  if (props.isEdit) {
    const updated = {
      id: props.id,
      name: name.value,
      location: location.value,
      type: type.value,
      rent: Number(rent.value),
      image: image.value,
      description: description.value,
      amenities: selectedAmenities.value
    }
    rentStore.editProperty(updated)
  } else {
    const newProp = {
      name: name.value,
      location: location.value,
      type: type.value,
      rent: Number(rent.value),
      image: image.value || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
      description: description.value,
      unitsCount: Number(unitsCount.value),
      amenities: selectedAmenities.value
    }
    
    // Add property
    const newPropId = rentStore.addProperty(newProp)
    
    // Auto-generate vacant units for this building (Flat 101, Flat 102...)
    for (let i = 1; i <= Number(unitsCount.value); i++) {
      const uName = `Flat ${100 + i}`
      rentStore.addUnit({
        propertyId: newPropId,
        propertyName: name.value,
        name: uName,
        rent: Number(rent.value)
      })
    }
  }

  router.push({ name: 'admin-properties' })
}

const cancelForm = () => {
  router.push({ name: 'admin-properties' })
}
</script>

<template>
  <div class="admin-property-form py-2 text-start">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">{{ titleText }}</h3>
      <p class="text-muted small mb-0">Record dimensions, pictures, core leasing rates, and generate building database directories.</p>
    </div>

    <!-- Card Form -->
    <div class="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
      <form @submit.prevent="handleSubmit">
        <div class="row g-4">
          <!-- Property Name -->
          <div class="col-12 col-md-6">
            <label class="form-label fw-semibold small text-muted">Building / Property Name</label>
            <input 
              v-model="name"
              type="text" 
              class="form-control rounded-pill border-light-subtle ps-3" 
              placeholder="e.g. Green Valley Apartment"
              required
            >
          </div>

          <!-- Location -->
          <div class="col-12 col-md-6">
            <label class="form-label fw-semibold small text-muted">Address / Location</label>
            <input 
              v-model="location"
              type="text" 
              class="form-control rounded-pill border-light-subtle ps-3" 
              placeholder="e.g. Dhanmondi, Dhaka"
              required
            >
          </div>

          <!-- Accommodation Type -->
          <div class="col-12 col-md-4">
            <label class="form-label fw-semibold small text-muted">Category Type</label>
            <select v-model="type" class="form-select rounded-pill border-light-subtle">
              <option v-for="t in propertyTypes" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>

          <!-- Default Monthly Rent -->
          <div class="col-12 col-md-4">
            <label class="form-label fw-semibold small text-muted">Baseline Rent (৳/mo)</label>
            <input 
              v-model="rent"
              type="number" 
              class="form-control rounded-pill border-light-subtle ps-3" 
              placeholder="e.g. 15000"
              required
            >
          </div>

          <!-- Units Count (Create Only) -->
          <div class="col-12 col-md-4" v-if="!isEdit">
            <label class="form-label fw-semibold small text-muted">Generate Vacant Flats Count</label>
            <input 
              v-model="unitsCount"
              type="number" 
              min="1"
              max="20"
              class="form-control rounded-pill border-light-subtle ps-3" 
              placeholder="e.g. 4"
              required
            >
          </div>

          <!-- Image URL -->
          <div class="col-12">
            <label class="form-label fw-semibold small text-muted">Picture URL Link</label>
            <input 
              v-model="image"
              type="url" 
              class="form-control rounded-pill border-light-subtle ps-3" 
              placeholder="https://images.unsplash.com/..."
            >
          </div>

          <!-- Description -->
          <div class="col-12">
            <label class="form-label fw-semibold small text-muted">Property Description</label>
            <textarea 
              v-model="description"
              rows="4" 
              class="form-control rounded-4 border-light-subtle ps-3 pt-3" 
              placeholder="Details on floor dimensions, rooms count, local transport links, rules..."
              required
            ></textarea>
          </div>

          <!-- Amenities Checklist -->
          <div class="col-12">
            <label class="form-label fw-semibold small text-muted d-block mb-3">Include Facilities</label>
            <div class="d-flex flex-wrap gap-4">
              <div v-for="amenity in availableAmenities" :key="amenity" class="form-check">
                <input 
                  v-model="selectedAmenities"
                  :value="amenity"
                  type="checkbox" 
                  class="form-check-input" 
                  :id="`amenity-${amenity}`"
                >
                <label class="form-check-label small" :for="`amenity-${amenity}`">
                  {{ amenity }}
                </label>
              </div>
            </div>
          </div>

          <!-- Buttons -->
          <div class="col-12 mt-5 d-flex gap-3">
            <button type="submit" class="btn btn-primary rounded-pill px-4 py-2.5 fw-semibold btn-glow-primary">
              <i class="bi bi-check2-circle me-1.5"></i> Save Details
            </button>
            <button type="button" @click="cancelForm" class="btn btn-outline-secondary rounded-pill px-4 py-2.5">
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.form-control:focus, .form-select:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
.form-check-input:checked {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}
</style>
