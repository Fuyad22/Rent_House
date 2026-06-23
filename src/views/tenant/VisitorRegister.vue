<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'

const authStore = useAuthStore()
const rentStore = useRentStore()

const currentUser = computed(() => authStore.currentUser)

// Local state
const visitorName = ref('')
const visitorPhone = ref('')
const visitPurpose = ref('Social Visit')
const activePass = ref(null) // Stores the last generated pass

const myVisitors = computed(() => {
  if (!currentUser.value) return []
  return rentStore.visitors.filter(v => v.tenantId === currentUser.value.id)
})

const handleRegisterVisitor = () => {
  if (!visitorName.value || !visitorPhone.value) {
    alert('Please enter visitor name and phone number!')
    return
  }
  
  if (!currentUser.value) return
  
  const visitorObj = {
    name: visitorName.value,
    phone: visitorPhone.value,
    purpose: visitPurpose.value,
    unitId: currentUser.value.unitId,
    unitName: currentUser.value.flatNo || 'Flat A-1',
    propertyId: currentUser.value.propertyId,
    propertyName: currentUser.value.propertyName || 'My Complex',
    tenantId: currentUser.value.id,
    tenantName: currentUser.value.name
  }
  
  const generatedPassId = rentStore.addVisitor(visitorObj)
  
  // Set active pass for display
  activePass.value = {
    passId: generatedPassId,
    name: visitorName.value,
    phone: visitorPhone.value,
    purpose: visitPurpose.value,
    unitName: currentUser.value.flatNo,
    propertyName: currentUser.value.propertyName,
    checkIn: new Date().toLocaleString()
  }
  
  // Reset form
  visitorName.value = ''
  visitorPhone.value = ''
  visitPurpose.value = 'Social Visit'
  
  alert('Visitor Registered Successfully! Print the QR Pass Card below.')
}

const printPass = () => {
  window.print()
}
</script>

<template>
  <div class="tenant-visitor-register text-start animate-fade-in">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">Visitor Pass Registration</h3>
      <p class="text-muted small mb-0">Pre-register your guests, relatives, or delivery personnel and generate dynamic QR entry passes.</p>
    </div>

    <div class="row g-4">
      <!-- Registration Form -->
      <div class="col-12 col-lg-5">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <h5 class="fw-bold text-dark mb-4">Register New Guest</h5>
          <form @submit.prevent="handleRegisterVisitor">
            <div class="mb-3">
              <label class="form-label small fw-semibold text-secondary">Visitor Name</label>
              <input v-model="visitorName" type="text" class="form-control rounded-pill ps-3" placeholder="Enter guest's full name" required>
            </div>
            <div class="mb-3">
              <label class="form-label small fw-semibold text-secondary">Contact Phone</label>
              <input v-model="visitorPhone" type="tel" class="form-control rounded-pill ps-3" placeholder="e.g. +880 17XXXXXXXX" required>
            </div>
            <div class="mb-4">
              <label class="form-label small fw-semibold text-secondary">Purpose of Visit</label>
              <select v-model="visitPurpose" class="form-select rounded-pill ps-3">
                <option value="Social Visit">Social / Family Visit</option>
                <option value="Home Delivery">Food / Courier Delivery</option>
                <option value="Repair Assistance">Technician / Serviceman</option>
                <option value="Business Meeting">Business Visit</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary w-100 rounded-pill py-2.5 fw-semibold btn-glow-primary">
              Generate Visitor Pass
            </button>
          </form>
        </div>
      </div>

      <!-- Visitor Pass Card Display -->
      <div class="col-12 col-lg-7">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100 d-flex flex-column align-items-center justify-content-center text-center">
          <div v-if="!activePass" class="text-muted py-5">
            <i class="bi bi-qr-code fs-1 d-block mb-3 opacity-25"></i>
            <p class="small mb-0">Generate a pass using the form on the left to show the printable security ticket.</p>
          </div>
          
          <div v-else class="w-100 animate-fade-in" style="max-width: 380px;">
            <div class="card border-0 shadow rounded-4 overflow-hidden text-start print-card" style="border: 2px solid #e2e8f0 !important;">
              <!-- Header -->
              <div class="p-3 bg-dark text-white d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center gap-2">
                  <i class="bi bi-house-heart-fill text-primary fs-5"></i>
                  <span class="fw-bold small" style="letter-spacing: -0.01em;">RentHouse Security</span>
                </div>
                <span class="badge bg-danger rounded-pill px-2 py-0.5 fw-bold" style="font-size: 0.65rem;">GUEST PASS</span>
              </div>
              
              <div class="card-body p-4 text-center">
                <!-- QR Code Box -->
                <div class="d-inline-block p-3 bg-light border rounded-4 mb-3 position-relative">
                  <!-- Simulated Premium QR Code using nested flexboxes and symbols -->
                  <div class="d-flex flex-wrap justify-content-center align-items-center bg-white border border-secondary border-opacity-10 rounded-2" style="width: 130px; height: 130px; padding: 6px;">
                    <i class="bi bi-qr-code text-dark display-4 mb-0" style="font-size: 5rem;"></i>
                  </div>
                </div>

                <h4 class="fw-extrabold text-dark mb-1 font-monospace">{{ activePass.passId }}</h4>
                <span class="badge bg-primary-subtle text-primary rounded-pill px-3 py-1 mb-4 fw-semibold" style="font-size: 0.75rem;">Checked In</span>

                <!-- Info Table -->
                <div class="text-start border-top pt-3" style="font-size: 0.825rem;">
                  <div class="row g-2 mb-2">
                    <div class="col-5 text-muted">Visitor Name:</div>
                    <div class="col-7 fw-bold text-dark">{{ activePass.name }}</div>
                  </div>
                  <div class="row g-2 mb-2">
                    <div class="col-5 text-muted">Phone Number:</div>
                    <div class="col-7 text-dark font-monospace">{{ activePass.phone }}</div>
                  </div>
                  <div class="row g-2 mb-2">
                    <div class="col-5 text-muted">Destination:</div>
                    <div class="col-7 text-dark">{{ activePass.propertyName }} ({{ activePass.unitName }})</div>
                  </div>
                  <div class="row g-2 mb-2">
                    <div class="col-5 text-muted">Purpose:</div>
                    <div class="col-7 text-dark">{{ activePass.purpose }}</div>
                  </div>
                  <div class="row g-2">
                    <div class="col-5 text-muted">Date/Time:</div>
                    <div class="col-7 text-dark" style="font-size: 0.75rem;">{{ activePass.checkIn }}</div>
                  </div>
                </div>
              </div>
              
              <!-- Footer instructions -->
              <div class="p-3 bg-light text-center border-top text-muted font-monospace" style="font-size: 0.65rem;">
                SCAN QR AT ENTRANCE FOR AUTOMATED LOGGING
              </div>
            </div>
            
            <button @click="printPass" class="btn btn-outline-secondary w-100 rounded-pill py-2 fw-semibold mt-4">
              <i class="bi bi-printer-fill me-1.5"></i> Print Guest Ticket
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- History list -->
    <div class="card border-0 shadow-sm rounded-4 p-4 bg-white mt-4 text-start">
      <h5 class="fw-bold text-dark mb-4">My Guest Entry History</h5>
      
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0" style="border: 1px solid #f1f5f9;">
          <thead class="bg-light text-muted uppercase small" style="font-size: 0.75rem;">
            <tr>
              <th class="ps-3 py-3">Pass ID</th>
              <th class="py-3">Visitor</th>
              <th class="py-3">Phone</th>
              <th class="py-3">Purpose</th>
              <th class="py-3">Check-In</th>
              <th class="py-3">Check-Out</th>
              <th class="py-3 pe-3 text-end">Status</th>
            </tr>
          </thead>
          <tbody style="font-size: 0.85rem;">
            <tr v-if="myVisitors.length === 0">
              <td colspan="7" class="text-center py-4 text-muted">No visitors registered.</td>
            </tr>
            <tr v-for="visit in myVisitors" :key="visit.id">
              <td class="ps-3 py-3 font-monospace fw-bold text-primary">{{ visit.passId }}</td>
              <td class="py-3 fw-semibold text-dark">{{ visit.name }}</td>
              <td class="py-3 text-secondary font-monospace">{{ visit.phone }}</td>
              <td class="py-3 text-secondary">{{ visit.purpose }}</td>
              <td class="py-3 text-secondary">{{ visit.checkIn }}</td>
              <td class="py-3 text-secondary">{{ visit.checkOut || 'Active' }}</td>
              <td class="py-3 pe-3 text-end">
                <span :class="['badge rounded-pill px-2.5 py-1 fw-semibold', 
                  visit.status === 'Checked In' ? 'bg-primary-subtle text-primary' : 'bg-secondary-subtle text-secondary']" style="font-size: 0.7rem;">
                  {{ visit.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fw-extrabold {
  font-weight: 800;
}
.bg-primary-subtle {
  background-color: rgba(13, 110, 253, 0.1) !important;
}
.bg-secondary-subtle {
  background-color: rgba(108, 117, 125, 0.1) !important;
}

@media print {
  body * {
    visibility: hidden;
  }
  .print-card, .print-card * {
    visibility: visible;
  }
  .print-card {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    max-width: 100%;
    box-shadow: none !important;
    border: 1px solid black !important;
  }
}
</style>
