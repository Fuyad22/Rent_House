<script setup>
import { ref, computed } from 'vue'
import { useRentStore } from '@/store/rentStore'

const rentStore = useRentStore()

// Filter Tab State
const activeTab = ref('All') // 'All', 'Pending', 'In Progress', 'Resolved'

// Filter Tickets based on tab selection
const filteredTickets = computed(() => {
  if (activeTab.value === 'All') return rentStore.maintenance
  return rentStore.maintenance.filter(m => m.status === activeTab.value)
})

// Status toggle handler
const updateStatus = (ticketId, status) => {
  rentStore.updateMaintenanceStatus(ticketId, status)
}

// Staff assignee handler
const updateAssignee = (ticketId, event) => {
  const staff = event.target.value
  rentStore.updateMaintenanceStatus(ticketId, null, staff)
}
</script>

<template>
  <div class="admin-maintenance-list text-start">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">Maintenance Requests</h3>
      <p class="text-muted small mb-0">Reconcile property complaints, assign repair dispatch crews, and track active tickets.</p>
    </div>

    <!-- Filter Tabs Row -->
    <div class="card border-0 shadow-sm rounded-4 p-3 bg-white mb-4">
      <div class="d-flex flex-wrap gap-2">
        <button 
          v-for="tab in ['All', 'Pending', 'In Progress', 'Resolved']" 
          :key="tab"
          @click="activeTab = tab"
          :class="['btn rounded-pill px-4 py-2 fw-semibold border-0', 
            activeTab === tab ? 'btn-primary text-white btn-glow-primary' : 'btn-light text-secondary']"
        >
          {{ tab }} 
          <span class="badge bg-white text-dark ms-1.5" style="font-size: 0.75rem;">
            {{ tab === 'All' ? rentStore.maintenance.length : rentStore.maintenance.filter(m => m.status === tab).length }}
          </span>
        </button>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredTickets.length === 0" class="card border-0 shadow-sm p-5 text-center rounded-4 bg-white">
      <i class="bi bi-tools text-muted display-4 mb-3"></i>
      <h5 class="fw-bold text-dark">No Maintenance Tickets</h5>
      <p class="text-muted small mb-0">All building flats are in working condition for this category filter.</p>
    </div>

    <!-- Tickets Grid -->
    <div class="row g-4" v-else>
      <div v-for="ticket in filteredTickets" :key="ticket.id" class="col-12 col-md-6 col-xxl-4 animate-fade-in">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100 position-relative">
          <!-- Priority Tag -->
          <span :class="['position-absolute top-4 end-4 badge rounded-pill px-3 py-1.5 fw-semibold', 
            ticket.priority === 'High' ? 'bg-danger-subtle text-danger' : 
            ticket.priority === 'Medium' ? 'bg-warning-subtle text-warning' : 'bg-secondary-subtle text-secondary']" style="font-size: 0.725rem;">
            {{ ticket.priority }} Priority
          </span>

          <span class="text-primary fw-bold small text-uppercase tracking-wider d-block mb-1">
            {{ ticket.propertyName }}
          </span>
          <h5 class="fw-bold text-dark mb-1 text-truncate pe-5">{{ ticket.title }}</h5>
          <small class="text-muted d-block mb-3">Unit Flat: <strong class="text-dark">{{ ticket.unitName }}</strong> &middot; Submitted: {{ ticket.dateSubmitted }}</small>
          
          <p class="text-muted small mb-4 text-break lh-relaxed" style="height: 60px; overflow-y: auto;">
            {{ ticket.description }}
          </p>

          <hr class="my-3 opacity-25">

          <!-- Action & Assignment Row -->
          <div class="row g-3">
            <!-- Dispatch Assignment -->
            <div class="col-6">
              <label class="form-label fw-semibold text-secondary mb-1" style="font-size: 0.725rem;">Assignee Crew</label>
              <input 
                type="text" 
                class="form-control form-control-sm rounded-pill border-light-subtle ps-3" 
                placeholder="Assign worker..." 
                :value="ticket.assignedStaff === 'Unassigned' ? '' : ticket.assignedStaff"
                @change="updateAssignee(ticket.id, $event)"
              >
            </div>

            <!-- Status Trigger -->
            <div class="col-6">
              <label class="form-label fw-semibold text-secondary mb-1" style="font-size: 0.725rem;">Resolve Stage</label>
              <select 
                class="form-select form-select-sm rounded-pill border-light-subtle" 
                :value="ticket.status"
                @change="updateStatus(ticket.id, $event.target.value)"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.top-4 {
  top: 1.5rem;
}
.end-4 {
  right: 1.5rem;
}
.tracking-wider {
  letter-spacing: 0.05em;
}
.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1) !important;
}
.bg-warning-subtle {
  background-color: rgba(255, 193, 7, 0.1) !important;
}
.bg-secondary-subtle {
  background-color: rgba(108, 117, 125, 0.1) !important;
}
.form-control-sm, .form-select-sm {
  font-size: 0.75rem;
  background-color: #f8fafc;
}
.form-control-sm:focus, .form-select-sm:focus {
  background-color: #ffffff;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
.lh-relaxed {
  line-height: 1.5;
}
.ms-1\.5 {
  margin-left: 0.375rem;
}
</style>
