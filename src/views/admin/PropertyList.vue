<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useRentStore } from '@/store/rentStore'
import DataTable from '@/components/DataTable.vue'

const router = useRouter()
const rentStore = useRentStore()

const headers = [
  { text: 'Property Name', value: 'name' },
  { text: 'Location', value: 'location' },
  { text: 'Type', value: 'type' },
  { text: 'Avg Rent', value: 'rent' },
  { text: 'Flats Total', value: 'unitsCount' },
  { text: 'Vacant', value: 'availableUnits' },
  { text: 'Actions', value: 'actions', sortable: false }
]

const properties = computed(() => rentStore.properties)

const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}

const handleEdit = (id) => {
  router.push({ name: 'admin-properties-edit', params: { id } })
}

const handleDelete = (id) => {
  if (confirm('Are you sure you want to delete this property? This will delete all units inside this building.')) {
    rentStore.deleteProperty(id)
  }
}
</script>

<template>
  <div class="admin-property-list">
    <!-- Header Title -->
    <div class="d-flex justify-content-between align-items-center mb-4 text-start">
      <div>
        <h3 class="fw-bold text-dark mb-1">Properties Database</h3>
        <p class="text-muted small mb-0">Manage buildings, studio complexes, villas, and amenities profiles.</p>
      </div>
      <div>
        <router-link :to="{ name: 'admin-properties-add' }" class="btn btn-primary rounded-pill px-4 fw-semibold btn-glow-primary">
          <i class="bi bi-plus-circle me-1.5"></i> Add Property
        </router-link>
      </div>
    </div>

    <!-- Data Table -->
    <DataTable :headers="headers" :items="properties" searchPlaceholder="Search properties...">
      <!-- Name slot -->
      <template #item-name="{ item }">
        <div class="d-flex align-items-center gap-3">
          <img :src="item.image" alt="Thumb" class="rounded-3 shadow-sm" style="width: 48px; height: 48px; object-fit: cover;">
          <div class="text-start">
            <span class="fw-bold text-dark d-block">{{ item.name }}</span>
            <small class="text-muted d-none d-sm-inline">{{ item.type }}</small>
          </div>
        </div>
      </template>

      <!-- Rent Slot -->
      <template #item-rent="{ item }">
        <span class="fw-semibold text-dark">{{ formatRent(item.rent) }}</span>
      </template>

      <!-- Available Units Slot -->
      <template #item-availableUnits="{ item }">
        <span :class="['badge px-2.5 py-1.5 fw-semibold', item.availableUnits > 0 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger']">
          {{ item.availableUnits }} vacant
        </span>
      </template>

      <!-- Actions slot -->
      <template #item-actions="{ item }">
        <div class="d-flex gap-2 justify-content-end">
          <button @click="handleEdit(item.id)" class="btn btn-sm btn-outline-secondary rounded-circle" style="width: 32px; height: 32px; padding: 0;">
            <i class="bi bi-pencil-square"></i>
          </button>
          <button @click="handleDelete(item.id)" class="btn btn-sm btn-outline-danger rounded-circle" style="width: 32px; height: 32px; padding: 0;">
            <i class="bi bi-trash"></i>
          </button>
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
