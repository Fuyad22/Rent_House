<script setup>
import { ref, computed } from 'vue'
import { useRentStore } from '@/store/rentStore'
import DataTable from '@/components/DataTable.vue'

const rentStore = useRentStore()

const headers = [
  { text: 'Unit Flat', value: 'name' },
  { text: 'Property Complex', value: 'propertyName' },
  { text: 'Monthly Rent', value: 'rent' },
  { text: 'Occupancy Status', value: 'status' },
  { text: 'Assigned Tenant', value: 'tenantName' },
  { text: 'Action', value: 'action', sortable: false }
]

const units = computed(() => {
  return rentStore.units.map(unit => {
    const prop = rentStore.getPropertyById(unit.propertyId)
    const tenant = unit.tenantId ? rentStore.getTenantById(unit.tenantId) : null
    return {
      ...unit,
      propertyName: prop ? prop.name : 'Unknown Building',
      tenantName: tenant ? tenant.name : '—'
    }
  })
})

// Format BDT currency
const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}

// Assignment Modal State
const showModal = ref(false)
const selectedUnit = ref(null)
const tenantName = ref('')
const tenantEmail = ref('')
const tenantPhone = ref('')
const leaseStart = ref('')
const leaseEnd = ref('')
const deposit = ref(0)

const openAssignModal = (unit) => {
  selectedUnit.value = unit
  tenantName.value = ''
  tenantEmail.value = ''
  tenantPhone.value = ''
  leaseStart.value = new Date().toISOString().split('T')[0]
  leaseEnd.value = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0] // 1 year
  deposit.value = unit.rent * 2 // 2 months deposit
  showModal.value = true
}

const closeAssignModal = () => {
  showModal.value = false
  selectedUnit.value = null
}

const handleAssign = () => {
  if (!tenantName.value || !tenantEmail.value || !tenantPhone.value || !leaseStart.value || !leaseEnd.value) {
    alert('Please fill out all assignment fields!')
    return
  }

  const prop = rentStore.getPropertyById(selectedUnit.value.propertyId)

  const newTenant = {
    name: tenantName.value,
    email: tenantEmail.value,
    phone: tenantPhone.value,
    unitId: selectedUnit.value.id,
    unitName: selectedUnit.value.name,
    propertyId: selectedUnit.value.propertyId,
    propertyName: prop ? prop.name : 'Unknown Property'
  }

  const leaseDetails = {
    startDate: leaseStart.value,
    endDate: leaseEnd.value,
    rentAmount: selectedUnit.value.rent,
    deposit: Number(deposit.value)
  }

  rentStore.addTenant(newTenant, leaseDetails)
  
  // Clean up
  closeAssignModal()
  alert('Tenant successfully assigned and lease registered!')
}
</script>

<template>
  <div class="admin-unit-list">
    <!-- Header -->
    <div class="mb-4 text-start">
      <h3 class="fw-bold text-dark mb-1">Flats & Units Directory</h3>
      <p class="text-muted small mb-0">Overview of individual apartment occupancy, rentals, and direct tenant assignments.</p>
    </div>

    <!-- Data Table -->
    <DataTable :headers="headers" :items="units" searchPlaceholder="Search flats or buildings...">
      <!-- Rent Slot -->
      <template #item-rent="{ item }">
        <span class="fw-semibold text-dark">{{ formatRent(item.rent) }}</span>
      </template>

      <!-- Status Slot -->
      <template #item-status="{ item }">
        <span :class="['badge rounded-pill px-3 py-1.5 fw-semibold', 
          item.status === 'Vacant' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger']">
          {{ item.status }}
        </span>
      </template>

      <!-- Assigned Tenant Slot -->
      <template #item-tenantName="{ item }">
        <span class="fw-medium" :class="item.tenantId ? 'text-dark fw-bold' : 'text-muted'">{{ item.tenantName }}</span>
      </template>

      <!-- Actions slot -->
      <template #item-action="{ item }">
        <div class="text-end">
          <button 
            v-if="item.status === 'Vacant'" 
            @click="openAssignModal(item)" 
            class="btn btn-primary btn-sm rounded-pill px-3 fw-semibold btn-glow-primary"
          >
            Assign Tenant
          </button>
          <span v-else class="text-muted small">Lease Active</span>
        </div>
      </template>
    </DataTable>

    <!-- Custom Assign Tenant Modal Backdrop -->
    <div v-if="showModal" class="modal-backdrop fade show" style="z-index: 1040;"></div>
    
    <!-- Custom Assign Tenant Modal Container -->
    <div v-if="showModal" class="modal fade show d-block" style="z-index: 1050; overflow-y: auto;" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content border-0 rounded-4 shadow-lg text-start">
          <div class="modal-header border-bottom py-3 px-4">
            <h5 class="modal-title fw-bold text-dark">
              Assign Tenant to {{ selectedUnit?.name }}
            </h5>
            <button type="button" class="btn-close" @click="closeAssignModal" aria-label="Close"></button>
          </div>
          
          <form @submit.prevent="handleAssign">
            <div class="modal-body py-4 px-4">
              <p class="text-muted small mb-4">Register tenant profile details and assign a lease schedule for this flat.</p>
              
              <div class="row g-3">
                <!-- Name -->
                <div class="col-12">
                  <label class="form-label fw-semibold small text-muted">Full Name</label>
                  <input v-model="tenantName" type="text" class="form-control rounded-pill border-light-subtle ps-3" placeholder="e.g. Fahim Anjum" required>
                </div>
                <!-- Email -->
                <div class="col-12 col-md-6">
                  <label class="form-label fw-semibold small text-muted">Email Address</label>
                  <input v-model="tenantEmail" type="email" class="form-control rounded-pill border-light-subtle ps-3" placeholder="fahim@gmail.com" required>
                </div>
                <!-- Phone -->
                <div class="col-12 col-md-6">
                  <label class="form-label fw-semibold small text-muted">Phone Number</label>
                  <input v-model="tenantPhone" type="tel" class="form-control rounded-pill border-light-subtle ps-3" placeholder="+880 1711..." required>
                </div>
                <!-- Lease Start -->
                <div class="col-12 col-md-6">
                  <label class="form-label fw-semibold small text-muted">Lease Start Date</label>
                  <input v-model="leaseStart" type="date" class="form-control rounded-pill border-light-subtle ps-3" required>
                </div>
                <!-- Lease End -->
                <div class="col-12 col-md-6">
                  <label class="form-label fw-semibold small text-muted">Lease End Date</label>
                  <input v-model="leaseEnd" type="date" class="form-control rounded-pill border-light-subtle ps-3" required>
                </div>
                <!-- Security Deposit -->
                <div class="col-12">
                  <label class="form-label fw-semibold small text-muted">Security Deposit Amount (৳)</label>
                  <input v-model="deposit" type="number" class="form-control rounded-pill border-light-subtle ps-3" required>
                </div>
              </div>
            </div>
            
            <div class="modal-footer border-top py-3 px-4">
              <button type="submit" class="btn btn-primary rounded-pill px-4 fw-semibold btn-glow-primary">
                Confirm Lease
              </button>
              <button type="button" class="btn btn-outline-secondary rounded-pill px-4" @click="closeAssignModal">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1) !important;
}
.modal-header .btn-close {
  padding: 0.5rem;
  margin: -0.5rem -0.5rem -0.5rem auto;
}
.form-control {
  background-color: #f8fafc;
}
.form-control:focus {
  background-color: #ffffff;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
</style>
