<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'

const router = useRouter()
const authStore = useAuthStore()
const rentStore = useRentStore()

const currentUser = computed(() => authStore.currentUser)

const myPayments = computed(() => {
  if (!currentUser.value) return []
  return rentStore.getPaymentsByTenantId(currentUser.value.id)
})

const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}

const handlePrintReceipt = (pay) => {
  alert(`Printing digital receipt for rent invoice ID: ${pay.id}\nMonth: ${pay.month}\nAmount: ${formatRent(pay.amount)}\nChannel: ${pay.method}`)
}

const handlePay = () => {
  router.push({ name: 'tenant-pay-rent' })
}
</script>

<template>
  <div class="tenant-payment-history text-start animate-fade-in">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4 text-start">
      <div>
        <h3 class="fw-bold text-dark mb-1">Rent Payment Ledger</h3>
        <p class="text-muted small mb-0">Overview of completed payments, print receipts, and reconcile due accounts.</p>
      </div>
      <div>
        <button @click="handlePay" class="btn btn-primary rounded-pill px-4 fw-semibold btn-glow-primary">
          Pay Rent Balance
        </button>
      </div>
    </div>

    <!-- Payments Table -->
    <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0" style="border: 1px solid #f1f5f9;">
          <thead class="bg-light text-muted uppercase small" style="font-size: 0.75rem;">
            <tr>
              <th class="ps-3 py-3">Invoiced Month</th>
              <th class="py-3">Amount Billed</th>
              <th class="py-3">Due Date</th>
              <th class="py-3">Payment Date</th>
              <th class="py-3">Channel Method</th>
              <th class="py-3 text-center">Status</th>
              <th class="py-3 pe-3 text-end">Action</th>
            </tr>
          </thead>
          <tbody style="font-size: 0.875rem;">
            <tr v-if="myPayments.length === 0">
              <td colspan="7" class="text-center py-5 text-muted">
                <i class="bi bi-wallet2 fs-3 mb-2 d-block"></i>
                No payment history records on file.
              </td>
            </tr>
            <tr v-for="pay in myPayments" :key="pay.id">
              <!-- Period -->
              <td class="ps-3 py-3 fw-bold text-dark">{{ pay.month }}</td>
              
              <!-- Amount -->
              <td class="py-3 fw-semibold text-dark">{{ formatRent(pay.amount) }}</td>
              
              <!-- Due date -->
              <td class="py-3 text-secondary">{{ pay.dueDate }}</td>
              
              <!-- Payment Date -->
              <td class="py-3 text-secondary">{{ pay.paymentDate || '—' }}</td>
              
              <!-- Method -->
              <td class="py-3 text-secondary">
                <span v-if="pay.method" class="badge bg-light text-dark border px-2 py-1.5 fw-medium">
                  {{ pay.method }}
                </span>
                <span v-else>—</span>
              </td>
              
              <!-- Status -->
              <td class="py-3 text-center">
                <span :class="['badge rounded-pill px-3 py-1.5 fw-semibold', 
                  pay.status === 'Paid' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger']">
                  {{ pay.status }}
                </span>
              </td>
              
              <!-- Action -->
              <td class="py-3 pe-3 text-end">
                <button 
                  v-if="pay.status === 'Paid'"
                  @click="handlePrintReceipt(pay)"
                  class="btn btn-outline-secondary btn-sm rounded-pill px-3"
                >
                  <i class="bi bi-printer me-1"></i> Receipt
                </button>
                <button 
                  v-else
                  @click="handlePay"
                  class="btn btn-primary btn-sm rounded-pill px-3 fw-semibold btn-glow-primary"
                >
                  Pay Rent
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1) !important;
}
</style>
