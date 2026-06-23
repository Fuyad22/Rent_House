<script setup>
import { ref, computed } from 'vue'
import { useRentStore } from '@/store/rentStore'

const rentStore = useRentStore()

const noteTitle = ref('')
const noteContent = ref('')
const noteTarget = ref('All') // 'All' or specific tenant ID
const successMsg = ref(false)

const handleSendNotification = () => {
  if (!noteTitle.value || !noteContent.value) {
    alert('Please enter a title and content!')
    return
  }

  const newNotification = {
    title: noteTitle.value,
    content: noteContent.value,
    target: noteTarget.value
  }

  rentStore.addNotification(newNotification)
  
  // Reset
  noteTitle.value = ''
  noteContent.value = ''
  noteTarget.value = 'All'
  successMsg.value = true

  setTimeout(() => {
    successMsg.value = false
  }, 4000)
}

const activeTenants = computed(() => {
  return rentStore.tenants.filter(t => t.status === 'Active')
})

const notifications = computed(() => {
  return [...rentStore.notifications].sort((a, b) => new Date(b.date) - new Date(a.date))
})
</script>

<template>
  <div class="admin-notifications text-start animate-fade-in">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">Announcements & Alerts</h3>
      <p class="text-muted small mb-0">Broadcast warnings, WASA maintenance notices, and invoice alerts to portal bulletin boards.</p>
    </div>

    <div class="row g-4">
      <!-- Broadcaster Form -->
      <div class="col-12 col-lg-5">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white sticky-top" style="top: 100px;">
          <h5 class="fw-bold text-dark mb-2">Create Announcement</h5>
          <p class="text-muted small mb-4">Send instant bulletins to dashboard feeds.</p>

          <div v-if="successMsg" class="alert alert-success border-0 rounded-3 p-3 mb-4 animate-fade-in" role="alert">
            <h6 class="alert-heading fw-bold d-flex align-items-center gap-2 mb-1">
              <i class="bi bi-check-circle-fill text-success fs-5"></i> Notice Broadcasted!
            </h6>
            <p class="mb-0 small text-success">
              Announcement has been recorded and pushed to targeted feeds.
            </p>
          </div>

          <form @submit.prevent="handleSendNotification">
            <!-- Title -->
            <div class="mb-3">
              <label class="form-label fw-semibold small text-muted">Notice Title</label>
              <input 
                v-model="noteTitle" 
                type="text" 
                class="form-control rounded-pill border-light-subtle ps-3" 
                placeholder="e.g. Lift maintenance, WASA clean..." 
                required
              >
            </div>

            <!-- Audience Target -->
            <div class="mb-3">
              <label class="form-label fw-semibold small text-muted">Target Audience</label>
              <select v-model="noteTarget" class="form-select rounded-pill border-light-subtle" required>
                <option value="All">All Tenants (Public Announcement)</option>
                <option v-for="t in activeTenants" :key="t.id" :value="t.id">
                  {{ t.name }} - ({{ t.propertyName }} {{ t.unitName }})
                </option>
              </select>
            </div>

            <!-- Content -->
            <div class="mb-4">
              <label class="form-label fw-semibold small text-muted">Notice Content</label>
              <textarea 
                v-model="noteContent" 
                rows="5" 
                class="form-control rounded-4 border-light-subtle ps-3 pt-3" 
                placeholder="Announce time range, recommendations, and emergency contacts..." 
                required
              ></textarea>
            </div>

            <button type="submit" class="btn btn-primary w-100 rounded-pill py-2.5 fw-semibold btn-glow-primary">
              <i class="bi bi-megaphone-fill me-1.5"></i> Broadcast Alert
            </button>
          </form>
        </div>
      </div>

      <!-- History log -->
      <div class="col-12 col-lg-7">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <h5 class="fw-bold text-dark mb-3">Broadcast Archives</h5>
          <p class="text-muted small mb-4">Past bulletins pushed in the system.</p>

          <div class="d-flex flex-column gap-3">
            <div v-if="notifications.length === 0" class="py-5 text-center text-muted">
              <i class="bi bi-bell-slash fs-3 mb-2 d-block"></i>
              No announcements made yet.
            </div>
            
            <div 
              v-for="notif in notifications" 
              :key="notif.id" 
              class="p-3 border rounded-3 bg-light-subtle position-relative animate-fade-in"
            >
              <span class="position-absolute top-3 end-3 badge bg-light text-secondary border px-2 py-1.5" style="font-size: 0.65rem;">
                Target: {{ notif.target === 'All' ? 'All Tenants' : 'Private Alert' }}
              </span>
              <h6 class="fw-bold text-dark mb-1 pe-5" style="font-size: 0.925rem;">{{ notif.title }}</h6>
              <small class="text-muted d-block mb-2"><i class="bi bi-clock me-1"></i> Date: {{ notif.date }}</small>
              <p class="mb-0 text-secondary small lh-base text-break">{{ notif.content }}</p>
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
.ms-1\.5 {
  margin-left: 0.375rem;
}
.top-3 {
  top: 1rem;
}
.end-3 {
  right: 1rem;
}
.sticky-top {
  z-index: 99;
}
</style>
