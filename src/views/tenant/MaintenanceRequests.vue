<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'

const authStore = useAuthStore()
const rentStore = useRentStore()

const currentUser = computed(() => authStore.currentUser)

const myTickets = computed(() => {
  if (!currentUser.value) return []
  return rentStore.getMaintenanceByTenantId(currentUser.value.id)
})

// New request form state
const showForm = ref(false)
const title = ref('')
const category = ref('Plumbing')
const priority = ref('Medium')
const description = ref('')
const successMsg = ref(false)

const handleSubmitTicket = () => {
  if (!title.value || !description.value) {
    alert('Please fill out the ticket title and description!')
    return
  }

  const newTicket = {
    tenantId: currentUser.value.id,
    tenantName: currentUser.value.name,
    propertyId: currentUser.value.propertyId,
    propertyName: currentUser.value.propertyName,
    unitId: currentUser.value.unitId,
    unitName: currentUser.value.flatNo,
    title: title.value,
    category: category.value,
    priority: priority.value,
    description: description.value
  }

  rentStore.addMaintenanceRequest(newTicket)
  
  // Clean up
  title.value = ''
  category.value = 'Plumbing'
  priority.value = 'Medium'
  description.value = ''
  showForm.value = false
  successMsg.value = true

  setTimeout(() => {
    successMsg.value = false
  }, 4000)
}
</script>

<template>
  <div class="tenant-maintenance-requests text-start animate-fade-in">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4 text-start">
      <div>
        <h3 class="fw-bold text-dark mb-1">Maintenance Board</h3>
        <p class="text-muted small mb-0">File repair tickets for your flat and track progress logs in real-time.</p>
      </div>
      <div>
        <button @click="showForm = !showForm" class="btn btn-primary rounded-pill px-4 fw-semibold btn-glow-primary">
          {{ showForm ? 'View Tickets' : 'New Repair Ticket' }}
        </button>
      </div>
    </div>

    <!-- Alert Success -->
    <div v-if="successMsg" class="alert alert-success border-0 rounded-3 p-3 mb-4 animate-fade-in" role="alert">
      <h6 class="alert-heading fw-bold d-flex align-items-center gap-2 mb-1">
        <i class="bi bi-check-circle-fill text-success fs-5"></i> Ticket Logged!
      </h6>
      <p class="mb-0 small text-success">
        Your maintenance order has been dispatched. Admin will schedule a dispatch crew shortly.
      </p>
    </div>

    <!-- Ticket Form -->
    <div v-if="showForm" class="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white mb-4 animate-fade-in">
      <h5 class="fw-bold text-dark mb-2">Request Repair Dispatch</h5>
      <p class="text-muted small mb-4">Provide details on the flat damage to ensure the correct team resolves it.</p>

      <form @submit.prevent="handleSubmitTicket">
        <div class="row g-3">
          <!-- Title -->
          <div class="col-12 col-md-6">
            <label class="form-label fw-semibold small text-muted">Issue Title</label>
            <input 
              v-model="title" 
              type="text" 
              class="form-control rounded-pill border-light-subtle ps-3" 
              placeholder="e.g. Kitchen sink pipe leaking, wiring short..." 
              required
            >
          </div>

          <!-- Category -->
          <div class="col-12 col-md-3">
            <label class="form-label fw-semibold small text-muted">Issue Category</label>
            <select v-model="category" class="form-select rounded-pill border-light-subtle">
              <option value="Plumbing">Plumbing</option>
              <option value="Electrical">Electrical</option>
              <option value="Structural">Structural</option>
              <option value="Appliance">Appliance repair</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <!-- Priority -->
          <div class="col-12 col-md-3">
            <label class="form-label fw-semibold small text-muted">Priority Level</label>
            <select v-model="priority" class="form-select rounded-pill border-light-subtle">
              <option value="Low">Low (General fix)</option>
              <option value="Medium">Medium (Affects daily use)</option>
              <option value="High">High (Urgent emergency)</option>
            </select>
          </div>

          <!-- Description -->
          <div class="col-12">
            <label class="form-label fw-semibold small text-muted">Detailed Description</label>
            <textarea 
              v-model="description" 
              rows="4" 
              class="form-control rounded-4 border-light-subtle ps-3 pt-3" 
              placeholder="Provide context. What room? When did it start? Is it causing leaks/sparks?" 
              required
            ></textarea>
          </div>

          <div class="col-12 mt-4 d-flex gap-3">
            <button type="submit" class="btn btn-primary rounded-pill px-4 py-2.5 fw-semibold btn-glow-primary">
              Submit Repair Order
            </button>
            <button type="button" @click="showForm = false" class="btn btn-outline-secondary rounded-pill px-4 py-2.5">
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>

    <!-- Tickets Logs List -->
    <div class="card border-0 shadow-sm rounded-4 p-4 bg-white" v-else>
      <h5 class="fw-bold text-dark mb-3">Repair Orders History</h5>
      <p class="text-muted small mb-4">Tickets submitted for flat {{ currentUser?.flatNo }} building.</p>

      <div class="row g-3">
        <div v-if="myTickets.length === 0" class="py-5 text-center text-muted">
          <i class="bi bi-emoji-smile fs-3 mb-2 d-block"></i>
          No maintenance request orders reported.
        </div>
        
        <div 
          v-for="ticket in myTickets" 
          :key="ticket.id" 
          class="col-12 col-md-6 animate-fade-in"
        >
          <div class="p-3 border rounded-3 bg-light-subtle position-relative h-100 d-flex flex-column">
            <!-- Priority Badge -->
            <span :class="['position-absolute top-3 end-3 badge rounded-pill px-2.5 py-1 fw-semibold', 
              ticket.priority === 'High' ? 'bg-danger-subtle text-danger' : 
              ticket.priority === 'Medium' ? 'bg-warning-subtle text-warning' : 'bg-secondary-subtle text-secondary']" style="font-size: 0.65rem;">
              {{ ticket.priority }}
            </span>

            <span class="text-primary fw-bold small text-uppercase tracking-wider d-block mb-1" style="font-size: 0.725rem;">
              {{ ticket.category || 'Maintenance' }}
            </span>
            <h6 class="fw-bold text-dark mb-1 pe-5 text-truncate">{{ ticket.title }}</h6>
            <small class="text-muted d-block mb-2">Submitted: {{ ticket.dateSubmitted }} &middot; Assigned Crew: {{ ticket.assignedStaff }}</small>
            
            <p class="text-muted small mb-3 text-break">{{ ticket.description }}</p>
            
            <!-- Ticket Status -->
            <div class="mt-auto pt-2 border-top border-light d-flex justify-content-between align-items-center">
              <span class="small text-muted">Status:</span>
              <span :class="['badge rounded-pill px-3 py-1.5 fw-bold', 
                ticket.status === 'Resolved' ? 'bg-success text-white' : 
                ticket.status === 'In Progress' ? 'bg-primary text-white' : 'bg-warning text-dark']" style="font-size: 0.7rem;">
                {{ ticket.status }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-control, .form-select {
  background-color: #f8fafc;
}
.form-control:focus, .form-select:focus {
  background-color: #ffffff;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
.bg-light-subtle {
  background-color: #f8fafc !important;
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
.tracking-wider {
  letter-spacing: 0.05em;
}
.top-3 {
  top: 1rem;
}
.end-3 {
  right: 1rem;
}
</style>
