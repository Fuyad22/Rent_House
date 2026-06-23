<script setup>
import { computed } from 'vue'
import { useRentStore } from '@/store/rentStore'
import DataTable from '@/components/DataTable.vue'

const rentStore = useRentStore()

const headers = [
  { text: 'Tenant Name', value: 'name' },
  { text: 'Email', value: 'email' },
  { text: 'Phone', value: 'phone' },
  { text: 'Assigned Property', value: 'propertyName' },
  { text: 'Flat Unit', value: 'unitName' },
  { text: 'Status', value: 'status' }
]

const tenants = computed(() => rentStore.tenants)
</script>

<template>
  <div class="admin-tenant-list">
    <!-- Header -->
    <div class="mb-4 text-start">
      <h3 class="fw-bold text-dark mb-1">Tenants Directory</h3>
      <p class="text-muted small mb-0">Database of registered tenants, billing contact cards, and assigned units.</p>
    </div>

    <!-- Data Table -->
    <DataTable :headers="headers" :items="tenants" searchPlaceholder="Search tenants directory...">
      <!-- Name -->
      <template #item-name="{ item }">
        <div class="d-flex align-items-center gap-2.5">
          <div class="bg-secondary-subtle text-secondary rounded-circle d-flex align-items-center justify-content-center fw-bold" style="width: 38px; height: 38px; font-size: 0.9rem;">
            {{ item.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() }}
          </div>
          <span class="fw-bold text-dark text-start">{{ item.name }}</span>
        </div>
      </template>

      <!-- Status -->
      <template #item-status="{ item }">
        <span :class="['badge rounded-pill px-3 py-1.5 fw-semibold', 
          item.status === 'Active' ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary']">
          {{ item.status }}
        </span>
      </template>

      <!-- Property Name -->
      <template #item-propertyName="{ item }">
        <span class="fw-semibold text-dark text-start d-block">{{ item.propertyName }}</span>
      </template>

      <!-- Flat Name -->
      <template #item-unitName="{ item }">
        <span class="badge bg-light text-dark border">{{ item.unitName }}</span>
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-secondary-subtle {
  background-color: rgba(108, 117, 125, 0.1) !important;
}
.gap-2\.5 {
  gap: 0.625rem;
}
</style>
