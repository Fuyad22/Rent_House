<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'

const authStore = useAuthStore()
const rentStore = useRentStore()

const currentUser = computed(() => authStore.currentUser)

const lease = computed(() => {
  if (!currentUser.value) return null
  return rentStore.getLeaseByTenantId(currentUser.value.id)
})

const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}

const printAgreement = () => {
  alert('Simulating PDF compilation. Downloading lease agreement document...')
}
</script>

<template>
  <div class="tenant-lease-details text-start animate-fade-in" v-if="lease">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4 text-start">
      <div>
        <h3 class="fw-bold text-dark mb-1">My Lease Agreement</h3>
        <p class="text-muted small mb-0">Review active tenancy lease dates, billing rates, and agreement clauses.</p>
      </div>
      <div>
        <button @click="printAgreement" class="btn btn-outline-primary rounded-pill px-4 fw-semibold">
          <i class="bi bi-printer me-1.5"></i> Download PDF
        </button>
      </div>
    </div>

    <!-- Contract specifications -->
    <div class="row g-4">
      <div class="col-12 col-lg-8">
        <div class="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
          <!-- Stamp paper representation top -->
          <div class="border border-warning border-3 p-4 rounded-3 mb-5 text-center bg-light-subtle">
            <h5 class="fw-bold text-uppercase text-warning-emphasis mb-1" style="letter-spacing: 0.1em;">Lease Agreement Contract</h5>
            <small class="text-muted">Government of the People's Republic of Bangladesh</small>
            <hr class="border-warning opacity-50 my-2">
            <span class="fw-bold text-secondary" style="font-size: 0.8rem;">Agreement Ref ID: {{ lease.id }}</span>
          </div>

          <!-- Parties -->
          <h5 class="fw-bold text-dark mb-4">1. Agreement Parties</h5>
          <p class="small text-secondary lh-relaxed mb-4">
            This agreement is entered into on <strong class="text-dark">{{ lease.startDate }}</strong>, by and between the Landlord, represented by <strong>RentHouse Letting Office</strong>, and the Tenant, <strong class="text-dark">{{ lease.tenantName }}</strong>, for the rental property flat detailed in Section 2.
          </p>

          <!-- Premises -->
          <h5 class="fw-bold text-dark mb-4">2. Rental Premises & Terms</h5>
          <div class="row g-4 mb-4">
            <div class="col-12 col-sm-6">
              <div class="p-3 border rounded-3 bg-light text-start">
                <small class="text-muted d-block mb-1">Property Complex</small>
                <strong class="text-dark d-block">{{ lease.propertyName }}</strong>
                <small class="text-muted">{{ lease.unitName }}</small>
              </div>
            </div>
            <div class="col-12 col-sm-6">
              <div class="p-3 border rounded-3 bg-light text-start">
                <small class="text-muted d-block mb-1">Contract Validity Period</small>
                <strong class="text-dark d-block">{{ lease.startDate }} to {{ lease.endDate }}</strong>
                <small class="text-success fw-bold">Active Agreement</small>
              </div>
            </div>
          </div>

          <!-- Rental Billing details -->
          <h5 class="fw-bold text-dark mb-4">3. Rent Schedule & Security Deposit</h5>
          <div class="row g-4 mb-4">
            <div class="col-6 col-md-4">
              <small class="text-muted d-block">Monthly Flat Rate</small>
              <strong class="text-dark fs-5">{{ formatRent(lease.rentAmount) }} / mo</strong>
            </div>
            <div class="col-6 col-md-4">
              <small class="text-muted d-block">Security Deposit</small>
              <strong class="text-dark fs-5">{{ formatRent(lease.deposit) }}</strong>
            </div>
            <div class="col-6 col-md-4">
              <small class="text-muted d-block">Deposit Status</small>
              <span class="badge bg-success-subtle text-success mt-1 rounded-pill px-2.5 py-1 fw-semibold">Cleared & Reconciled</span>
            </div>
          </div>

          <!-- Policies summaries -->
          <h5 class="fw-bold text-dark mb-3">4. Summary of Key Legal Clauses</h5>
          <ul class="list-unstyled d-flex flex-column gap-3 small text-muted">
            <li class="d-flex align-items-start gap-2">
              <i class="bi bi-patch-check text-primary mt-1"></i>
              <span><strong>Rent Payment:</strong> Monthly rent must be cleared by the 10th day of each calendar month. Late payments will incur policy penalties as detailed in system settings.</span>
            </li>
            <li class="d-flex align-items-start gap-2">
              <i class="bi bi-patch-check text-primary mt-1"></i>
              <span><strong>Notice Period:</strong> Either party can terminate this contract by issuing a minimum of 1 calendar month notice. Terminating the contract will free up the flat occupancy database.</span>
            </li>
            <li class="d-flex align-items-start gap-2">
              <i class="bi bi-patch-check text-primary mt-1"></i>
              <span><strong>Security Return:</strong> The security deposit is fully refundable upon termination of tenancy, subject to checking flat rooms condition and clearing pending invoices.</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Landlord signatures mockup side column -->
      <div class="col-12 col-lg-4">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white text-center">
          <h6 class="fw-bold text-dark mb-4">Official Signatures</h6>
          
          <div class="p-3 border border-dashed rounded-3 bg-light mb-4">
            <small class="text-muted d-block mb-3">Letting Office Signature</small>
            <i class="bi bi-pencil-fill text-muted fs-4"></i>
            <span class="fw-bold d-block text-dark font-cursive mt-2" style="font-family: 'Courier New', monospace; letter-spacing: -0.05em;">Imran_Letting</span>
            <hr class="my-2">
            <small class="text-muted">Imran Hossain (DU SWE)</small>
          </div>

          <div class="p-3 border border-dashed rounded-3 bg-light mb-0">
            <small class="text-muted d-block mb-3">Tenant Signature</small>
            <i class="bi bi-pencil-fill text-muted fs-4"></i>
            <span class="fw-bold d-block text-dark font-cursive mt-2" style="font-family: 'Courier New', monospace; letter-spacing: -0.05em;">{{ lease.tenantName.replace(' ', '_') }}</span>
            <hr class="my-2">
            <small class="text-muted">{{ lease.tenantName }}</small>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- No Active contract state -->
  <div class="py-5 text-center text-muted" v-else>
    <i class="bi bi-exclamation-triangle fs-3 mb-2 d-block"></i>
    Please register or assign a property to view contract specifications.
  </div>
</template>

<style scoped>
.bg-light-subtle {
  background-color: #fcfcfc !important;
}
.lh-relaxed {
  line-height: 1.6;
}
.border-warning {
  border-color: #ffc107 !important;
}
.text-warning-emphasis {
  color: #664d03 !important;
}
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
</style>
