<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'

const router = useRouter()
const authStore = useAuthStore()
const rentStore = useRentStore()

const currentUser = computed(() => authStore.currentUser)

// Find outstanding payment
const outstandingPayment = computed(() => {
  if (!currentUser.value) return null
  const myPays = rentStore.getPaymentsByTenantId(currentUser.value.id)
  return myPays.find(p => p.status === 'Due')
})

const selectedMethod = ref('bKash')

// Late Fee and Partial Payment States
const isPastDue = computed(() => {
  if (!outstandingPayment.value) return false
  return new Date(outstandingPayment.value.dueDate) < new Date()
})
const lateFee = computed(() => {
  return isPastDue.value ? 500 : 0
})
const totalOutstanding = computed(() => {
  if (!outstandingPayment.value) return 0
  return outstandingPayment.value.amount + lateFee.value
})

const isPartialPay = ref(false)
const customAmount = ref(0)

// Modal Checkout Gateway State
const showCheckoutModal = ref(false)
const gatewayStep = ref(1) // 1 = Phone Input, 2 = OTP verification, 3 = PIN / Card info
const inputPhone = ref('')
const inputOTP = ref('')
const inputPIN = ref('')
const inputCardNo = ref('')
const inputCardExpiry = ref('')
const inputCardCVV = ref('')

const isProcessing = ref(false)

const openCheckout = () => {
  if (!outstandingPayment.value) return
  if (isPartialPay.value) {
    if (customAmount.value <= 0 || customAmount.value > totalOutstanding.value) {
      alert(`Please enter a valid partial amount between ৳1 and ৳${totalOutstanding.value}.`)
      return
    }
  }
  gatewayStep.value = 1
  inputPhone.value = currentUser.value.phone || ''
  inputOTP.value = ''
  inputPIN.value = ''
  inputCardNo.value = ''
  inputCardExpiry.value = ''
  inputCardCVV.value = ''
  showCheckoutModal.value = true
}

const closeCheckout = () => {
  showCheckoutModal.value = false
}

const handleNextStep = () => {
  if (gatewayStep.value === 1) {
    if (selectedMethod.value === 'Card') {
      gatewayStep.value = 3 // Cards proceed directly to payment details
    } else {
      if (!inputPhone.value) {
        alert('Please enter your mobile wallet number!')
        return
      }
      gatewayStep.value = 2 // Move to OTP
    }
  } else if (gatewayStep.value === 2) {
    if (!inputOTP.value) {
      alert('Please enter verification OTP code!')
      return
    }
    gatewayStep.value = 3 // Move to PIN
  }
}

const handleFinalizePayment = async () => {
  if (selectedMethod.value === 'Card') {
    if (!inputCardNo.value || !inputCardExpiry.value || !inputCardCVV.value) {
      alert('Please fill out card credentials!')
      return
    }
  } else {
    if (!inputPIN.value) {
      alert('Please enter your wallet PIN!')
      return
    }
  }

  isProcessing.value = true
  
  // Simulate payment processing (600ms)
  await new Promise(resolve => setTimeout(resolve, 600))
  
  // Record payment in Store
  const amountPaid = isPartialPay.value ? customAmount.value : null
  rentStore.recordPayment(outstandingPayment.value.id, selectedMethod.value, amountPaid, lateFee.value)
  
  isProcessing.value = false
  closeCheckout()
  alert('Rent Payment Completed Successfully! Invoice Status: Reconciled.')
  router.push({ name: 'tenant-dashboard' })
}

const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}
</script>

<template>
  <div class="tenant-pay-rent text-start animate-fade-in">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">Pay Monthly Rent</h3>
      <p class="text-muted small mb-0">Pay your rental invoice instantly using local payment channels.</p>
    </div>

    <!-- Outstanding Bill Summary -->
    <div class="row g-4 justify-content-center">
      <div class="col-12 col-md-10 col-lg-8">
        <!-- If fully paid -->
        <div v-if="!outstandingPayment" class="card border-0 shadow-sm p-5 text-center rounded-4 bg-white animate-fade-in">
          <i class="bi bi-patch-check-fill text-success display-2 mb-3"></i>
          <h4 class="fw-bold text-dark">No Pending Invoices</h4>
          <p class="text-muted small mb-4 mx-auto" style="max-width: 400px;">
            Your rental ledger is fully paid. Thank you for clearing bills on time!
          </p>
          <router-link :to="{ name: 'tenant-payments' }" class="btn btn-outline-primary rounded-pill px-4">
            View Ledger History
          </router-link>
        </div>

        <!-- Billing Invoice Card -->
        <div v-else class="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
          <div class="card-header bg-primary text-white py-3.5 px-4 d-flex justify-content-between align-items-center">
            <span class="fw-bold"><i class="bi bi-receipt me-1.5"></i> Rent Invoice</span>
            <span class="badge bg-danger rounded-pill px-2.5 py-1">Due July 01, 2026</span>
          </div>

          <div class="card-body p-4 p-md-5">
            <div class="row g-3 mb-5 border-bottom border-light pb-4">
              <div class="col-6 text-start">
                <small class="text-muted d-block mb-1">Lease Invoiced Month</small>
                <strong class="text-dark fs-6">{{ outstandingPayment.month }}</strong>
              </div>
              <div class="col-6 text-end">
                <small class="text-muted d-block mb-1">Flat / Unit</small>
                <strong class="text-dark fs-6">{{ outstandingPayment.propertyName }} - {{ outstandingPayment.unitName }}</strong>
              </div>
            </div>

            <!-- Detailed Invoice breakdown with Late Fee & Partial Payments -->
            <div class="p-4 bg-light rounded-4 mb-5 border-start border-primary border-4 text-start animate-fade-in">
              <div class="d-flex justify-content-between mb-2">
                <span class="text-muted">Base Monthly Rent:</span>
                <span class="fw-semibold text-dark">{{ formatRent(outstandingPayment.amount) }}</span>
              </div>
              <div v-if="lateFee > 0" class="d-flex justify-content-between mb-2 text-danger">
                <span>Late Fee Penalty (Overdue):</span>
                <span>+{{ formatRent(lateFee) }}</span>
              </div>
              <div class="d-flex justify-content-between border-top pt-2 mb-3">
                <strong class="text-dark">Total Outstanding Due:</strong>
                <strong class="text-primary fs-5">{{ formatRent(totalOutstanding) }}</strong>
              </div>

              <!-- Partial payment inputs -->
              <div class="border-top pt-3">
                <div class="form-check form-switch mb-3">
                  <input class="form-check-input" type="checkbox" role="switch" id="partialPaySwitch" v-model="isPartialPay" @change="customAmount = isPartialPay ? totalOutstanding : 0">
                  <label class="form-check-label small fw-semibold text-secondary" for="partialPaySwitch">Make Partial Payment</label>
                </div>
                <div v-if="isPartialPay" class="animate-fade-in">
                  <label class="form-label small fw-semibold text-secondary">Enter Amount to Pay (৳)</label>
                  <input type="number" class="form-control rounded-pill ps-3" v-model.number="customAmount" :max="totalOutstanding" min="1">
                  <small class="text-muted mt-1 d-block" style="font-size: 0.75rem;">Remaining balance will be automatically invoiced as a due remainder.</small>
                </div>
              </div>
            </div>

            <!-- Selection of gateway -->
            <h6 class="fw-bold text-dark mb-3 text-start">Select Payment Method</h6>
            <div class="d-flex flex-column gap-3 mb-5">
              <!-- bKash -->
              <label class="d-flex align-items-center justify-content-between p-3 border rounded-3 cursor-pointer" :class="{'border-primary bg-primary-light-subtle': selectedMethod === 'bKash'}">
                <div class="d-flex align-items-center gap-3">
                  <input type="radio" v-model="selectedMethod" value="bKash" class="form-check-input mb-0">
                  <div class="text-start">
                    <strong class="text-dark d-block">bKash Wallet</strong>
                    <small class="text-muted">Instant pay via Pink Mobile Gateway</small>
                  </div>
                </div>
                <span class="text-pink fw-extrabold" style="font-family: sans-serif; color: #d12053;">bKash</span>
              </label>

              <!-- Nagad -->
              <label class="d-flex align-items-center justify-content-between p-3 border rounded-3 cursor-pointer" :class="{'border-primary bg-primary-light-subtle': selectedMethod === 'Nagad'}">
                <div class="d-flex align-items-center gap-3">
                  <input type="radio" v-model="selectedMethod" value="Nagad" class="form-check-input mb-0">
                  <div class="text-start">
                    <strong class="text-dark d-block">Nagad Wallet</strong>
                    <small class="text-muted">Instant pay via Orange Mobile Gateway</small>
                  </div>
                </div>
                <span class="text-orange fw-extrabold" style="font-family: sans-serif; color: #f26822;">Nagad</span>
              </label>

              <!-- Card -->
              <label class="d-flex align-items-center justify-content-between p-3 border rounded-3 cursor-pointer" :class="{'border-primary bg-primary-light-subtle': selectedMethod === 'Card'}">
                <div class="d-flex align-items-center gap-3">
                  <input type="radio" v-model="selectedMethod" value="Card" class="form-check-input mb-0">
                  <div class="text-start">
                    <strong class="text-dark d-block">Debit or Credit Card</strong>
                    <small class="text-muted">Visa / MasterCard secure checkout</small>
                  </div>
                </div>
                <div class="d-flex gap-1.5 text-secondary fs-5">
                  <i class="bi bi-credit-card"></i>
                </div>
              </label>
            </div>

            <!-- Proceed -->
            <button @click="openCheckout" class="btn btn-primary w-100 rounded-pill py-3 fw-bold btn-glow-primary">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- MOCK PAYMENTS CHECKOUT GATEWAYS OVERLAY MODAL -->
    <div v-if="showCheckoutModal" class="modal-backdrop fade show" style="z-index: 1040;"></div>
    <div v-if="showCheckoutModal" class="modal fade show d-block" style="z-index: 1050;" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-sm modal-dialog-centered" role="document" style="max-width: 360px;">
        <!-- bkash style modal -->
        <div v-if="selectedMethod === 'bKash'" class="modal-content border-0 rounded-3 text-center" style="background-color: #d12053; color: white;">
          <div class="py-4 px-3 text-center position-relative">
            <span class="d-block fw-extrabold fs-3">bKash</span>
            <span class="d-block small mt-1">Merchant Pay Terminal</span>
            <button type="button" class="btn-close btn-close-white position-absolute top-3 end-3" @click="closeCheckout"></button>
          </div>
          <div class="bg-white text-dark py-4 px-4 rounded-bottom-3 text-start">
            <div class="d-flex justify-content-between mb-4 border-bottom pb-2">
              <span class="small text-muted">Merchant: RentHouse Ltd</span>
              <strong class="text-dark">{{ formatRent(isPartialPay ? customAmount : totalOutstanding) }}</strong>
            </div>

            <!-- Step 1: Phone -->
            <div v-if="gatewayStep === 1">
              <label class="form-label small fw-semibold text-secondary">Your bKash Account Number</label>
              <input v-model="inputPhone" type="tel" class="form-control rounded ps-3 py-2 border-secondary mb-3" placeholder="017XXXXXXXX" required>
              <p class="text-muted small" style="font-size: 0.725rem;">By proceeding, you agree to the bKash terms and conditions.</p>
              <button @click="handleNextStep" class="btn btn-secondary w-100 py-2 mt-2" style="background-color: #d12053; border-color: #d12053; color: white;">Proceed</button>
            </div>

            <!-- Step 2: OTP -->
            <div v-if="gatewayStep === 2">
              <label class="form-label small fw-semibold text-secondary">Verification Code (OTP)</label>
              <input v-model="inputOTP" type="text" class="form-control rounded ps-3 py-2 border-secondary mb-3" placeholder="Enter 6 digit OTP" required>
              <p class="text-muted small" style="font-size: 0.725rem;">A mock OTP code was simulated to your phone.</p>
              <button @click="handleNextStep" class="btn btn-secondary w-100 py-2 mt-2" style="background-color: #d12053; border-color: #d12053; color: white;">Verify OTP</button>
            </div>

            <!-- Step 3: PIN -->
            <div v-if="gatewayStep === 3">
              <label class="form-label small fw-semibold text-secondary">Enter Wallet PIN</label>
              <input v-model="inputPIN" type="password" class="form-control rounded ps-3 py-2 border-secondary mb-3" placeholder="••••" maxlength="5" required>
              <p class="text-muted small" style="font-size: 0.725rem;">Enter mock PIN to authorize this billing checkout.</p>
              <button @click="handleFinalizePayment" class="btn btn-secondary w-100 py-2 mt-2" :disabled="isProcessing" style="background-color: #d12053; border-color: #d12053; color: white;">
                <span v-if="isProcessing" class="spinner-border spinner-border-sm me-1"></span>
                Confirm Payment
              </button>
            </div>
          </div>
        </div>

        <!-- nagad style modal -->
        <div v-else-if="selectedMethod === 'Nagad'" class="modal-content border-0 rounded-3 text-center" style="background-color: #f26822; color: white;">
          <div class="py-4 px-3 text-center position-relative">
            <span class="d-block fw-extrabold fs-3">Nagad</span>
            <span class="d-block small mt-1">Merchant Pay Terminal</span>
            <button type="button" class="btn-close btn-close-white position-absolute top-3 end-3" @click="closeCheckout"></button>
          </div>
          <div class="bg-white text-dark py-4 px-4 rounded-bottom-3 text-start">
            <div class="d-flex justify-content-between mb-4 border-bottom pb-2">
              <span class="small text-muted">Merchant: RentHouse Ltd</span>
              <strong class="text-dark">{{ formatRent(isPartialPay ? customAmount : totalOutstanding) }}</strong>
            </div>

            <!-- Step 1: Phone -->
            <div v-if="gatewayStep === 1">
              <label class="form-label small fw-semibold text-secondary">Your Nagad Mobile Number</label>
              <input v-model="inputPhone" type="tel" class="form-control rounded ps-3 py-2 border-secondary mb-3" placeholder="017XXXXXXXX" required>
              <button @click="handleNextStep" class="btn btn-secondary w-100 py-2 mt-2" style="background-color: #f26822; border-color: #f26822; color: white;">Proceed</button>
            </div>

            <!-- Step 2: OTP -->
            <div v-if="gatewayStep === 2">
              <label class="form-label small fw-semibold text-secondary">Verification Code (OTP)</label>
              <input v-model="inputOTP" type="text" class="form-control rounded ps-3 py-2 border-secondary mb-3" placeholder="Enter OTP code" required>
              <button @click="handleNextStep" class="btn btn-secondary w-100 py-2 mt-2" style="background-color: #f26822; border-color: #f26822; color: white;">Verify OTP</button>
            </div>

            <!-- Step 3: PIN -->
            <div v-if="gatewayStep === 3">
              <label class="form-label small fw-semibold text-secondary">Enter Nagad PIN</label>
              <input v-model="inputPIN" type="password" class="form-control rounded ps-3 py-2 border-secondary mb-3" placeholder="••••" maxlength="4" required>
              <button @click="handleFinalizePayment" class="btn btn-secondary w-100 py-2 mt-2" :disabled="isProcessing" style="background-color: #f26822; border-color: #f26822; color: white;">
                <span v-if="isProcessing" class="spinner-border spinner-border-sm me-1"></span>
                Confirm Payment
              </button>
            </div>
          </div>
        </div>

        <!-- cards style modal -->
        <div v-else class="modal-content border-0 rounded-4 text-start">
          <div class="modal-header border-bottom py-3 px-4">
            <h5 class="modal-title fw-bold text-dark"><i class="bi bi-credit-card me-1.5"></i> Secure Checkout</h5>
            <button type="button" class="btn-close" @click="closeCheckout"></button>
          </div>
          <div class="modal-body py-4 px-4 text-dark">
            <div class="d-flex justify-content-between mb-4 border-bottom pb-2">
              <span class="small text-muted">Pay To: RentHouse</span>
              <strong class="text-dark">{{ formatRent(isPartialPay ? customAmount : totalOutstanding) }}</strong>
            </div>

            <label class="form-label small fw-semibold text-secondary">Card Number</label>
            <input v-model="inputCardNo" type="text" class="form-control rounded-pill border-light-subtle ps-3 mb-3" placeholder="4111 2222 3333 4444" required>
            
            <div class="row g-2 mb-4">
              <div class="col-6">
                <label class="form-label small fw-semibold text-secondary">Expiry MM/YY</label>
                <input v-model="inputCardExpiry" type="text" class="form-control rounded-pill border-light-subtle ps-3 text-center" placeholder="12/28" required>
              </div>
              <div class="col-6">
                <label class="form-label small fw-semibold text-secondary">CVV Code</label>
                <input v-model="inputCardCVV" type="password" class="form-control rounded-pill border-light-subtle ps-3 text-center" placeholder="•••" maxlength="3" required>
              </div>
            </div>

            <button @click="handleFinalizePayment" class="btn btn-primary w-100 rounded-pill py-2.5 fw-semibold btn-glow-primary" :disabled="isProcessing">
              <span v-if="isProcessing" class="spinner-border spinner-border-sm me-1"></span>
              Proceed Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fw-extrabold {
  font-weight: 800;
}
.cursor-pointer {
  cursor: pointer;
}
.bg-primary-light-subtle {
  background-color: rgba(13, 110, 253, 0.05) !important;
}
.gap-1\.5 {
  gap: 0.375rem;
}
.modal-header .btn-close {
  padding: 0.5rem;
  margin: -0.5rem -0.5rem -0.5rem auto;
}
.top-3 {
  top: 1rem;
}
.end-3 {
  right: 1rem;
}
.bg-grid-pattern {
  background-image: radial-gradient(white 1px, transparent 1px);
  background-size: 16px 16px;
}
.z-3 {
  z-index: 3;
}
.form-control, .form-select {
  background-color: #f8fafc;
}
.form-control:focus, .form-select:focus {
  background-color: #ffffff;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
</style>
