<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'

const authStore = useAuthStore()
const rentStore = useRentStore()

const currentUser = computed(() => authStore.currentUser)

const myComplaints = computed(() => {
  if (!currentUser.value) return []
  return rentStore.getComplaintsByTenantId(currentUser.value.id)
})

const showForm = ref(false)
const title = ref('')
const description = ref('')
const successMsg = ref(false)

const handleSubmitComplaint = () => {
  if (!title.value || !description.value) {
    alert('Please enter a complaint title and description!')
    return
  }

  const newComp = {
    tenantId: currentUser.value.id,
    tenantName: currentUser.value.name,
    title: title.value,
    description: description.value
  }

  rentStore.addComplaint(newComp)

  title.value = ''
  description.value = ''
  showForm.value = false
  successMsg.value = true

  setTimeout(() => {
    successMsg.value = false
  }, 4000)
}
</script>

<template>
  <div class="tenant-complaints text-start animate-fade-in">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4 text-start">
      <div>
        <h3 class="fw-bold text-dark mb-1">Grievances & Complaints</h3>
        <p class="text-muted small mb-0">Submit building complaints and track landlord responses.</p>
      </div>
      <div>
        <button @click="showForm = !showForm" class="btn btn-primary rounded-pill px-4 fw-semibold btn-glow-primary">
          {{ showForm ? 'View Complaints' : 'Report Issue' }}
        </button>
      </div>
    </div>

    <!-- Alert Success -->
    <div v-if="successMsg" class="alert alert-success border-0 rounded-3 p-3 mb-4 animate-fade-in" role="alert">
      <h6 class="alert-heading fw-bold d-flex align-items-center gap-2 mb-1">
        <i class="bi bi-check-circle-fill text-success fs-5"></i> Complaint Registered!
      </h6>
      <p class="mb-0 small text-success">
        Your complaint has been submitted. The letting team will review the issue.
      </p>
    </div>

    <!-- Complaint Form -->
    <div v-if="showForm" class="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white mb-4 animate-fade-in">
      <h5 class="fw-bold text-dark mb-2">Log Building Complaint</h5>
      <p class="text-muted small mb-4">Detail the problem. Issues will be forwarded to the chief letting officer.</p>

      <form @submit.prevent="handleSubmitComplaint">
        <div class="mb-3">
          <label class="form-label fw-semibold small text-muted">Topic / Short Summary</label>
          <input 
            v-model="title" 
            type="text" 
            class="form-control rounded-pill border-light-subtle ps-3" 
            placeholder="e.g. Loud water pump vibration, hallway garbage blockage..." 
            required
          >
        </div>

        <div class="mb-4">
          <label class="form-label fw-semibold small text-muted">Detailed Description</label>
          <textarea 
            v-model="description" 
            rows="4" 
            class="form-control rounded-4 border-light-subtle ps-3 pt-3" 
            placeholder="Please detail the location, dates, impact, and proposed solutions..." 
            required
          ></textarea>
        </div>

        <div class="d-flex gap-3">
          <button type="submit" class="btn btn-primary rounded-pill px-4 py-2.5 fw-semibold btn-glow-primary">
            Register Complaint
          </button>
          <button type="button" @click="showForm = false" class="btn btn-outline-secondary rounded-pill px-4 py-2.5">
            Cancel
          </button>
        </div>
      </form>
    </div>

    <!-- History list -->
    <div class="card border-0 shadow-sm rounded-4 p-4 bg-white" v-else>
      <h5 class="fw-bold text-dark mb-3">Logged Grievances History</h5>
      <p class="text-muted small mb-4">Tickets submitted for flat {{ currentUser?.flatNo }} building.</p>

      <div class="d-flex flex-column gap-4">
        <div v-if="myComplaints.length === 0" class="py-5 text-center text-muted">
          <i class="bi bi-chat-left-heart fs-3 mb-2 d-block"></i>
          No building complaints logged.
        </div>

        <div 
          v-for="comp in myComplaints" 
          :key="comp.id" 
          class="p-4 border rounded-3 bg-light-subtle position-relative animate-fade-in d-flex flex-column"
        >
          <!-- Status Badge -->
          <span :class="['position-absolute top-4 end-4 badge rounded-pill px-3 py-1.5 fw-semibold', 
            comp.status === 'Replied' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning']" style="font-size: 0.725rem;">
            {{ comp.status }}
          </span>

          <span class="text-primary fw-bold small text-uppercase tracking-wider d-block mb-1" style="font-size: 0.725rem;">
            Complaint Ticket
          </span>
          <h5 class="fw-bold text-dark mb-1 pe-5 text-truncate">{{ comp.title }}</h5>
          <small class="text-muted d-block mb-3">Submitted: {{ comp.dateSubmitted }}</small>
          
          <p class="text-muted small mb-4 text-break lh-relaxed bg-light p-3 rounded-3" style="max-height: 100px; overflow-y: auto;">
            {{ comp.description }}
          </p>

          <!-- Admin Response Section -->
          <div v-if="comp.reply" class="bg-primary-subtle border-start border-3 border-primary p-3 rounded-3 mt-2">
            <h6 class="fw-bold text-primary mb-1" style="font-size: 0.8rem;">
              <i class="bi bi-reply-fill"></i> Manager Feedback:
            </h6>
            <p class="mb-0 text-muted small lh-relaxed">{{ comp.reply }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-control {
  background-color: #f8fafc;
}
.form-control:focus {
  background-color: #ffffff;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
.bg-light-subtle {
  background-color: #f8fafc !important;
}
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-warning-subtle {
  background-color: rgba(255, 193, 7, 0.1) !important;
}
.bg-primary-subtle {
  background-color: rgba(13, 110, 253, 0.08) !important;
}
.top-4 {
  top: 1.5rem;
}
.end-4 {
  right: 1.5rem;
}
.tracking-wider {
  letter-spacing: 0.05em;
}
.lh-relaxed {
  line-height: 1.55;
}
</style>
