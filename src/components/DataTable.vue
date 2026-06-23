<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  headers: {
    type: Array,
    required: true // [{ text: 'Tenant', value: 'tenantName', sortable: true }]
  },
  items: {
    type: Array,
    required: true
  },
  searchPlaceholder: {
    type: String,
    default: 'Search records...'
  },
  defaultSortKey: {
    type: String,
    default: ''
  },
  defaultSortDesc: {
    type: Boolean,
    default: false
  }
})

const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(5)
const sortKey = ref(props.defaultSortKey)
const sortDesc = ref(props.defaultSortDesc)

// Reset page on search
watch(searchQuery, () => {
  currentPage.value = 1
})

// Sort handler
const handleSort = (key, sortable = true) => {
  if (!sortable) return
  if (sortKey.value === key) {
    sortDesc.value = !sortDesc.value
  } else {
    sortKey.value = key
    sortDesc.value = false
  }
}

// Filtered and Sorted Items
const filteredAndSortedItems = computed(() => {
  let result = [...props.items]

  // 1. Filter by Search Query
  if (searchQuery.value.trim() !== '') {
    const q = searchQuery.value.toLowerCase().trim()
    result = result.filter(item => {
      return Object.values(item).some(val => {
        if (val === null || val === undefined) return false
        return String(val).toLowerCase().includes(q)
      })
    })
  }

  // 2. Sort Items
  if (sortKey.value) {
    result.sort((a, b) => {
      let valA = a[sortKey.value]
      let valB = b[sortKey.value]

      // Handle numbers
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortDesc.value ? valB - valA : valA - valB
      }

      // Handle strings
      valA = String(valA).toLowerCase()
      valB = String(valB).toLowerCase()
      if (valA < valB) return sortDesc.value ? 1 : -1
      if (valA > valB) return sortDesc.value ? -1 : 1
      return 0
    })
  }

  return result
})

// Pagination
const totalPages = computed(() => {
  return Math.ceil(filteredAndSortedItems.value.length / itemsPerPage.value) || 1
})

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredAndSortedItems.value.slice(start, end)
})

const displayedRange = computed(() => {
  if (filteredAndSortedItems.value.length === 0) return '0 to 0 of 0'
  const start = (currentPage.value - 1) * itemsPerPage.value + 1
  const end = Math.min(currentPage.value * itemsPerPage.value, filteredAndSortedItems.value.length)
  return `${start}-${end} of ${filteredAndSortedItems.value.length}`
})

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}
</script>

<template>
  <div class="card border-0 shadow-sm rounded-3">
    <!-- Header panel with search & page sizes -->
    <div class="card-header bg-white border-0 py-3 px-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
      <!-- Search -->
      <div class="position-relative style-search" style="max-width: 320px; width: 100%;">
        <span class="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
          <i class="bi bi-search"></i>
        </span>
        <input 
          v-model="searchQuery" 
          type="text" 
          class="form-control rounded-pill ps-5 border-light-subtle bg-light-subtle" 
          :placeholder="searchPlaceholder"
        >
      </div>

      <!-- Page Size Selector -->
      <div class="d-flex align-items-center gap-2">
        <small class="text-muted text-nowrap">Show entries:</small>
        <select v-model="itemsPerPage" class="form-select form-select-sm rounded-pill border-light-subtle" style="width: 80px;">
          <option :value="5">5</option>
          <option :value="10">10</option>
          <option :value="25">25</option>
          <option :value="50">50</option>
        </select>
      </div>
    </div>

    <!-- Table -->
    <div class="table-responsive-custom">
      <table class="table table-custom table-hover mb-0">
        <thead>
          <tr>
            <th 
              v-for="h in headers" 
              :key="h.value" 
              @click="handleSort(h.value, h.sortable)" 
              :class="{'cursor-pointer user-select-none': h.sortable !== false}"
            >
              <div class="d-flex align-items-center gap-1">
                {{ h.text }}
                <span v-if="h.sortable !== false" class="text-muted">
                  <i v-if="sortKey !== h.value" class="bi bi-arrow-down-up small opacity-50"></i>
                  <i v-else-if="sortDesc" class="bi bi-sort-down text-primary"></i>
                  <i v-else class="bi bi-sort-up text-primary"></i>
                </span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="paginatedItems.length === 0">
            <td :colspan="headers.length" class="text-center py-5 text-muted">
              <i class="bi bi-inbox fs-3 mb-2 d-block"></i>
              No matching records found.
            </td>
          </tr>
          <tr v-for="(item, idx) in paginatedItems" :key="item.id || idx" class="align-middle">
            <td v-for="h in headers" :key="h.value">
              <!-- Slotted Cell support -->
              <slot :name="`item-${h.value}`" :item="item" :index="idx">
                {{ item[h.value] }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination Footer -->
    <div class="card-footer bg-white border-0 py-3 px-4 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3">
      <small class="text-muted">Showing {{ displayedRange }} entries</small>

      <!-- Pagination Buttons -->
      <nav v-if="totalPages > 1" aria-label="Table navigation">
        <ul class="pagination pagination-sm mb-0 rounded-pill overflow-hidden">
          <li class="page-item" :class="{'disabled': currentPage === 1}">
            <button class="page-link py-2 px-3 border-0 bg-light" @click="goToPage(currentPage - 1)">
              <i class="bi bi-chevron-left"></i>
            </button>
          </li>
          <li 
            v-for="p in totalPages" 
            :key="p" 
            class="page-item" 
            :class="{'active': currentPage === p}"
          >
            <button class="page-link py-2 px-3 border-0" @click="goToPage(p)">
              {{ p }}
            </button>
          </li>
          <li class="page-item" :class="{'disabled': currentPage === totalPages}">
            <button class="page-link py-2 px-3 border-0 bg-light" @click="goToPage(currentPage + 1)">
              <i class="bi bi-chevron-right"></i>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}
.bg-light-subtle {
  background-color: #f1f5f9 !important;
}
.form-control:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
.page-item.active .page-link {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
  color: #fff;
}
.page-link {
  color: #64748b;
}
.page-link:hover {
  background-color: #e2e8f0;
}
</style>
