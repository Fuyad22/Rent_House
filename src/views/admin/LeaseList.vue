<script setup>
import { computed } from 'vue'
import { useRentStore } from '@/store/rentStore'
import DataTable from '@/components/DataTable.vue'

const rentStore = useRentStore()

const headers = [
  { text: 'Tenant', value: 'tenantName' },
  { text: 'Property / Flat', value: 'propertyName' },
  { text: 'Start Date', value: 'startDate' },
  { text: 'End Date', value: 'endDate' },
  { text: 'Monthly Rent', value: 'rentAmount' },
  { text: 'Deposit Paid', value: 'deposit' },
  { text: 'Status', value: 'status' },
  { text: 'Action', value: 'action', sortable: false }
]

const leases = computed(() => {
  return rentStore.leases.map(lease => {
    const prop = rentStore.getPropertyById(lease.propertyId)
    return {
      ...lease,
      propertyFlatName: `${lease.propertyName} - ${lease.unitName}`
    }
  })
})

const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}

const handleTerminate = (leaseId) => {
  if (confirm('Are you absolutely sure you want to terminate this lease agreement? The assigned unit flat status will revert to Vacant.')) {
    rentStore.terminateLease(leaseId)
    alert('Lease agreement terminated successfully.')
  }
}
</script>

<template>
  <div class="admin-lease-list">
    <!-- Header -->
    <div class="mb-4 text-start">
      <h3 class="fw-bold text-dark mb-1">Lease Agreements</h3>
      <p class="text-muted small mb-0">Track contractual dates, security deposit ledgers, and terminate active tenancies.</p>
    </div>

    <!-- Data Table -->
    <DataTable :headers="headers" :items="leases" searchPlaceholder="Search leases...">
      <!-- Property Flat -->
      <template #item-propertyName="{ item }">
        <div class="text-start">
          <span class="fw-semibold text-dark d-block" style="font-size: 0.9rem;">{{ item.propertyName }}</span>
          <span class="badge bg-light text-dark border small mt-1">{{ item.unitName }}</span>
        </div>
      </template>

      <!-- Rent -->
      <template #item-rentAmount="{ item }">
        <span class="fw-bold text-dark">{{ formatRent(item.rentAmount) }}</span>
      </template>

      <!-- Deposit -->
      <template #item-deposit="{ item }">
        <span class="text-secondary">{{ formatRent(item.deposit) }}</span>
      </template>

      <!-- Status -->
      <template #item-status="{ item }">
        <span :class="['badge rounded-pill px-3 py-1.5 fw-semibold', 
          item.status === 'Active' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger']">
          {{ item.status }}
        </span>
      </template>

      <!-- Action -->
      <template #item-action="{ item }">
        <div class="text-end">
          <button 
            v-if="item.status === 'Active'" 
            @click="handleTerminate(item.id)" 
            class="btn btn-outline-danger btn-sm rounded-pill px-3"
          >
            Terminate
          </button>
          <span v-else class="text-muted small">Terminated</span>
        </div>
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1) !important;
}
</style>
