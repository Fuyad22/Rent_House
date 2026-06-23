<script setup>
import { ref, computed } from 'vue'
import { useRentStore } from '@/store/rentStore'

const rentStore = useRentStore()

const complaints = computed(() => rentStore.complaints)

// Modal Reply State
const showReplyModal = ref(false)
const selectedComplaint = ref(null)
const replyText = ref('')

const openReplyModal = (comp) => {
  selectedComplaint.value = comp
  replyText.value = comp.reply || ''
  showReplyModal.value = true
}

const closeReplyModal = () => {
  showReplyModal.value = false
  selectedComplaint.value = null
  replyText.value = ''
}

const handleReply = () => {
  if (!replyText.value.trim()) {
    alert('Please enter a response message!')
    return
  }

  rentStore.replyToComplaint(selectedComplaint.value.id, replyText.value)
  closeReplyModal()
  alert('Response successfully dispatched to tenant portal!')
}
</script>

<template>
  <div class="admin-complaints-list text-start animate-fade-in">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">Tenants Grievances</h3>
      <p class="text-muted small mb-0">Address tenant complaints, issue resolutions, and log policy replies.</p>
    </div>

    <!-- Empty State -->
    <div v-if="complaints.length === 0" class="card border-0 shadow-sm p-5 text-center rounded-4 bg-white">
      <i class="bi bi-chat-heart text-muted display-4 mb-3"></i>
      <h5 class="fw-bold text-dark">No Grievances Logged</h5>
      <p class="text-muted small mb-0">Tenants have logged no complaints for this property collection.</p>
    </div>

    <!-- Complaints Grid -->
    <div class="row g-4" v-else>
      <div v-for="comp in complaints" :key="comp.id" class="col-12 col-md-6 animate-fade-in">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100 position-relative d-flex flex-column">
          <!-- Status Badge -->
          <span :class="['position-absolute top-4 end-4 badge rounded-pill px-3 py-1.5 fw-semibold', 
            comp.status === 'Replied' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning']" style="font-size: 0.725rem;">
            {{ comp.status }}
          </span>

          <span class="text-primary fw-bold small text-uppercase tracking-wider d-block mb-1">
            Grievance Ticket
          </span>
          <h5 class="fw-bold text-dark mb-1 text-truncate pe-5">{{ comp.title }}</h5>
          <small class="text-muted d-block mb-3">
            Tenant: <strong class="text-dark">{{ comp.tenantName }}</strong> &middot; Submitted: {{ comp.dateSubmitted }}
          </small>

          <p class="text-muted small mb-4 text-break lh-relaxed bg-light p-3 rounded-3" style="max-height: 100px; overflow-y: auto;">
            {{ comp.description }}
          </p>

          <!-- Admin Response Section -->
          <div class="mt-auto pt-3 border-top border-light">
            <div v-if="comp.reply" class="bg-primary-subtle border-start border-3 border-primary p-3 rounded-3 mb-3">
              <h6 class="fw-bold text-primary mb-1" style="font-size: 0.8rem;">
                <i class="bi bi-reply-fill"></i> Manager Response:
              </h6>
              <p class="mb-0 text-muted small lh-relaxed">{{ comp.reply }}</p>
            </div>
            
            <button 
              @click="openReplyModal(comp)" 
              class="btn btn-outline-primary w-100 rounded-pill btn-sm fw-semibold"
            >
              {{ comp.reply ? 'Edit Response' : 'Respond to Tenant' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Reply Modal -->
    <div v-if="showReplyModal" class="modal-backdrop fade show" style="z-index: 1040;"></div>
    <div v-if="showReplyModal" class="modal fade show d-block" style="z-index: 1050;" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content border-0 rounded-4 shadow-lg">
          <div class="modal-header border-bottom py-3 px-4">
            <h5 class="modal-title fw-bold text-dark">Grievance Feedback Form</h5>
            <button type="button" class="btn-close" @click="closeReplyModal"></button>
          </div>
          
          <form @submit.prevent="handleReply">
            <div class="modal-body py-4 px-4 text-start">
              <div class="mb-3">
                <label class="form-label fw-semibold small text-muted">Tenant Complaint Details</label>
                <div class="bg-light p-3 rounded-3 small text-muted">
                  <strong>Title:</strong> {{ selectedComplaint?.title }} <br>
                  <strong>Content:</strong> {{ selectedComplaint?.description }}
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label fw-semibold small text-muted">Your Response / Solution</label>
                <textarea 
                  v-model="replyText" 
                  rows="4" 
                  class="form-control rounded-4 border-light-subtle ps-3 pt-3" 
                  placeholder="Type official response, actions to be taken, timelines..." 
                  required
                ></textarea>
              </div>
            </div>
            
            <div class="modal-footer border-top py-3 px-4">
              <button type="submit" class="btn btn-primary rounded-pill px-4 fw-semibold btn-glow-primary">
                Send Response
              </button>
              <button type="button" class="btn btn-outline-secondary rounded-pill px-4" @click="closeReplyModal">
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
.top-4 {
  top: 1.5rem;
}
.end-4 {
  right: 1.5rem;
}
.tracking-wider {
  letter-spacing: 0.05em;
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
.lh-relaxed {
  line-height: 1.55;
}
.form-control:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
</style>
