<script setup>
import { computed } from 'vue'
import { useRentStore } from '@/store/rentStore'
import DataTable from '@/components/DataTable.vue'

const rentStore = useRentStore()

const headers = [
  { text: 'Visitor Pass ID', value: 'passId' },
  { text: 'Visitor Name', value: 'name' },
  { text: 'Phone Number', value: 'phone' },
  { text: 'Destination unit', value: 'unitDetails' },
  { text: 'Tenant Visited', value: 'tenantName' },
  { text: 'Purpose', value: 'purpose' },
  { text: 'Check-In', value: 'checkIn' },
  { text: 'Check-Out', value: 'checkOut' },
  { text: 'Status', value: 'status' },
  { text: 'Actions', value: 'action', sortable: false }
]

const visitorsList = computed(() => {
  return rentStore.visitors.map(visitor => ({
    ...visitor,
    unitDetails: `${visitor.propertyName} · ${visitor.unitName}`
  }))
})

const handleCheckout = (visitorId) => {
  rentStore.checkoutVisitor(visitorId)
  alert('Visitor checked out successfully. Pass deactivated.')
}
</script>

<template>
  <div class="admin-visitor-list animate-fade-in">
    <!-- Header -->
    <div class="mb-4 text-start">
      <h3 class="fw-bold text-dark mb-1">Visitor Passes & Logs</h3>
      <p class="text-muted small mb-0">Monitor building entry, generate guest records, and update checkout timestamps.</p>
    </div>

    <!-- Quick Stats -->
    <div class="row g-4 mb-4 text-start">
      <div class="col-12 col-md-6">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white d-flex flex-row align-items-center gap-3">
          <div class="p-3 rounded-circle bg-primary-subtle text-primary">
            <i class="bi bi-person-fill-lock fs-3"></i>
          </div>
          <div>
            <h6 class="text-muted mb-0 small">Active Checked In</h6>
            <h3 class="fw-bold mb-0">{{ visitorsList.filter(v => v.status === 'Checked In').length }} Guests</h3>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white d-flex flex-row align-items-center gap-3">
          <div class="p-3 rounded-circle bg-success-subtle text-success">
            <i class="bi bi-clock-history fs-3"></i>
          </div>
          <div>
            <h6 class="text-muted mb-0 small">Total Visits (History)</h6>
            <h3 class="fw-bold mb-0">{{ visitorsList.length }} Entries</h3>
          </div>
        </div>
      </div>
    </div>

    <!-- Table -->
    <DataTable :headers="headers" :items="visitorsList" searchPlaceholder="Search visitors by ID, name, or unit...">
      <!-- Pass ID -->
      <template #item-passId="{ item }">
        <span class="font-monospace fw-bold text-primary">{{ item.passId }}</span>
      </template>

      <!-- Unit Details -->
      <template #item-unitDetails="{ item }">
        <div class="text-start">
          <span class="text-dark fw-semibold d-block" style="font-size: 0.85rem;">{{ item.propertyName }}</span>
          <span class="badge bg-light text-dark border small mt-1">{{ item.unitName }}</span>
        </div>
      </template>

      <!-- Status -->
      <template #item-status="{ item }">
        <span :class="['badge rounded-pill px-3 py-1.5 fw-semibold', 
          item.status === 'Checked In' ? 'bg-primary-subtle text-primary' : 'bg-secondary-subtle text-secondary']">
          {{ item.status }}
        </span>
      </template>

      <!-- Check Out Date -->
      <template #item-checkOut="{ item }">
        <span class="text-secondary">{{ item.checkOut || 'Active' }}</span>
      </template>

      <!-- Action -->
      <template #item-action="{ item }">
        <div class="text-end">
          <button 
            v-if="item.status === 'Checked In'" 
            @click="handleCheckout(item.id)" 
            class="btn btn-outline-danger btn-sm rounded-pill px-3"
          >
            Check Out
          </button>
          <span v-else class="text-muted small">Checked Out</span>
        </div>
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.bg-primary-subtle {
  background-color: rgba(13, 110, 253, 0.1) !important;
}
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-secondary-subtle {
  background-color: rgba(108, 117, 125, 0.1) !important;
}
</style>
