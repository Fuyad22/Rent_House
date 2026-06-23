<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRentStore } from '@/store/rentStore'

const rentStore = useRentStore()

const currency = ref('৳')
const lateFee = ref(500)
const gracePeriodDays = ref(5)
const enableBkash = ref(true)
const enableNagad = ref(true)
const enableCard = ref(true)
const successMsg = ref(false)

const activityLogs = computed(() => rentStore.activityLogs)

onMounted(() => {
  const s = rentStore.settings
  currency.value = s.currency || '৳'
  lateFee.value = s.lateFee || 500
  gracePeriodDays.value = s.gracePeriodDays || 5
})

const handleSave = () => {
  const updatedSettings = {
    currency: currency.value,
    lateFee: Number(lateFee.value),
    gracePeriodDays: Number(gracePeriodDays.value)
  }

  rentStore.updateSettings(updatedSettings)
  rentStore.logActivity('Global settings updated', 'Super Admin')
  successMsg.value = true
  
  setTimeout(() => {
    successMsg.value = false
  }, 4000)
}
</script>

<template>
  <div class="admin-settings text-start animate-fade-in">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">Global Settings</h3>
      <p class="text-muted small mb-0">Configure default currencies, late billing policy fines, and activate mobile wallets.</p>
    </div>

    <!-- Alert success -->
    <div v-if="successMsg" class="alert alert-success border-0 rounded-3 p-3 mb-4 animate-fade-in" role="alert">
      <h6 class="alert-heading fw-bold d-flex align-items-center gap-2 mb-1">
        <i class="bi bi-check-circle-fill text-success fs-5"></i> Settings Locked!
      </h6>
      <p class="mb-0 small text-success">
        Global application parameters have been updated and written to cache memory.
      </p>
    </div>

    <div class="row g-4">
      <!-- Rental Policies Settings -->
      <div class="col-12 col-lg-7">
        <div class="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
          <h5 class="fw-bold text-dark mb-4">Rental Policies & Invoicing</h5>

          <form @submit.prevent="handleSave">
            <div class="row g-3">
              <!-- Currency -->
              <div class="col-12 col-md-6">
                <label class="form-label fw-semibold small text-muted">Currency Code Symbol</label>
                <select v-model="currency" class="form-select rounded-pill border-light-subtle">
                  <option value="৳">৳ (BDT Taka)</option>
                  <option value="$">$ (USD Dollar)</option>
                  <option value="€">€ (Euro)</option>
                </select>
              </div>

              <!-- Late Fee Fine -->
              <div class="col-12 col-md-6">
                <label class="form-label fw-semibold small text-muted">Late Payment Fine (Flat Rate)</label>
                <input 
                  v-model="lateFee" 
                  type="number" 
                  class="form-control rounded-pill border-light-subtle ps-3" 
                  required
                >
              </div>

              <!-- Grace period -->
              <div class="col-12 col-md-6">
                <label class="form-label fw-semibold small text-muted">Grace Period (Days)</label>
                <input 
                  v-model="gracePeriodDays" 
                  type="number" 
                  min="0"
                  max="30"
                  class="form-control rounded-pill border-light-subtle ps-3" 
                  required
                >
                <small class="text-muted d-block mt-1 style-small" style="font-size: 0.7rem;">Days allowed before late fee fine is appended.</small>
              </div>
            </div>

            <hr class="my-4 opacity-25">

            <button type="submit" class="btn btn-primary rounded-pill px-4 py-2.5 fw-semibold btn-glow-primary">
              <i class="bi bi-check-lg me-1"></i> Save Changes
            </button>
          </form>
        </div>
      </div>

      <!-- Payment Gateways Settings -->
      <div class="col-12 col-lg-5">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <h5 class="fw-bold text-dark mb-2">Integrated Gateways</h5>
          <p class="text-muted small mb-4">Toggle digital receipt payment channels on checkout gateways.</p>

          <div class="d-flex flex-column gap-3">
            <div class="d-flex justify-content-between align-items-center p-3 border rounded-3">
              <div class="d-flex align-items-center gap-2">
                <i class="bi bi-wallet2 text-primary fs-4"></i>
                <div class="text-start">
                  <strong class="small d-block text-dark">bKash Merchant Pay</strong>
                  <small class="text-muted style-small" style="font-size: 0.7rem;">Direct checkout modal</small>
                </div>
              </div>
              <div class="form-check form-switch mb-0">
                <input v-model="enableBkash" class="form-check-input" type="checkbox" role="switch">
              </div>
            </div>

            <div class="d-flex justify-content-between align-items-center p-3 border rounded-3">
              <div class="d-flex align-items-center gap-2">
                <i class="bi bi-wallet2 text-warning fs-4"></i>
                <div class="text-start">
                  <strong class="small d-block text-dark">Nagad Merchant Pay</strong>
                  <small class="text-muted style-small" style="font-size: 0.7rem;">Direct checkout modal</small>
                </div>
              </div>
              <div class="form-check form-switch mb-0">
                <input v-model="enableNagad" class="form-check-input" type="checkbox" role="switch">
              </div>
            </div>

            <div class="d-flex justify-content-between align-items-center p-3 border rounded-3">
              <div class="d-flex align-items-center gap-2">
                <i class="bi bi-credit-card text-success fs-4"></i>
                <div class="text-start">
                  <strong class="small d-block text-dark">Debit & Credit Cards</strong>
                  <small class="text-muted style-small" style="font-size: 0.7rem;">Visa, MasterCard gateway</small>
                </div>
              </div>
              <div class="form-check form-switch mb-0">
                <input v-model="enableCard" class="form-check-input" type="checkbox" role="switch">
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Audit Logs Section -->
    <div class="card border-0 shadow-sm rounded-4 p-4 bg-white mt-4">
      <h5 class="fw-bold text-dark mb-1"><i class="bi bi-shield-check text-success me-2"></i> Security Audit Logs</h5>
      <p class="text-muted small mb-4">Chronological record of system activities, configuration changes, and authorization logs.</p>
      
      <div class="table-responsive animate-fade-in" style="max-height: 350px; overflow-y: auto;">
        <table class="table table-hover align-middle mb-0" style="border: 1px solid #f1f5f9; font-size: 0.85rem;">
          <thead class="bg-light text-muted uppercase small" style="position: sticky; top: 0; z-index: 1;">
            <tr>
              <th class="ps-3 py-2.5 bg-light">Timestamp</th>
              <th class="py-2.5 bg-light">Action Event</th>
              <th class="py-2.5 bg-light pe-3 text-end">Operating User</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="log in activityLogs" :key="log.id">
              <td class="ps-3 py-2.5 font-monospace text-secondary" style="font-size: 0.75rem;">{{ log.date }}</td>
              <td class="py-2.5 fw-semibold text-dark">{{ log.action }}</td>
              <td class="py-2.5 pe-3 text-end font-monospace text-muted" style="font-size: 0.8rem;">{{ log.user }}</td>
            </tr>
          </tbody>
        </table>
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
.form-check-input:checked {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}
</style>
