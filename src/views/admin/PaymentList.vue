<script setup>
import { ref, computed } from 'vue'
import { useRentStore } from '@/store/rentStore'
import DataTable from '@/components/DataTable.vue'

const rentStore = useRentStore()

const headers = [
  { text: 'Tenant', value: 'tenantName' },
  { text: 'Property / Flat', value: 'propertyName' },
  { text: 'Period', value: 'month' },
  { text: 'Amount', value: 'amount' },
  { text: 'Payment Date', value: 'paymentDate' },
  { text: 'Method', value: 'method' },
  { text: 'Status', value: 'status' },
  { text: 'Action', value: 'action', sortable: false }
]

const payments = computed(() => rentStore.payments)

const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}

// Payment Recording modal
const showRecordModal = ref(false)
const selectedPayment = ref(null)
const payMethod = ref('bKash')

// Invoice Generation modal
const showInvoiceModal = ref(false)
const selectedTenantId = ref('')
const invoicePeriod = ref('July 2026')
const invoiceAmount = ref(15000)

const openRecordModal = (pay) => {
  selectedPayment.value = pay
  payMethod.value = 'bKash'
  showRecordModal.value = true
}

const handleRecordPayment = () => {
  if (!selectedPayment.value) return
  rentStore.recordPayment(selectedPayment.value.id, payMethod.value)
  showRecordModal.value = false
  selectedPayment.value = null
  alert('Rent payment logged successfully!')
}

const openInvoiceModal = () => {
  selectedTenantId.value = ''
  invoicePeriod.value = 'July 2026'
  invoiceAmount.value = 15000
  showInvoiceModal.value = true
}

// Watch selected tenant to set lease rent amount
const handleTenantChange = () => {
  const tenant = rentStore.tenants.find(t => t.id === selectedTenantId.value)
  if (tenant) {
    const lease = rentStore.getLeaseByTenantId(tenant.id)
    invoiceAmount.value = lease ? lease.rentAmount : 15000
  }
}

const handleGenerateInvoice = () => {
  if (!selectedTenantId.value || !invoicePeriod.value || !invoiceAmount.value) {
    alert('Please fill out all fields!')
    return
  }

  const tenant = rentStore.tenants.find(t => t.id === selectedTenantId.value)
  if (!tenant) return

  const newInvoice = {
    tenantId: tenant.id,
    tenantName: tenant.name,
    propertyId: tenant.propertyId,
    propertyName: tenant.propertyName,
    unitId: tenant.unitId,
    unitName: tenant.unitName,
    amount: Number(invoiceAmount.value),
    month: invoicePeriod.value,
    dueDate: new Date(new Date().setDate(10)).toISOString().split('T')[0] // Defaults to 10th of next month
  }

  rentStore.addDueRent(newInvoice)
  showInvoiceModal.value = false
  alert('Rent invoice generated successfully!')
}

// Active tenants for billing
const activeTenants = computed(() => {
  return rentStore.tenants.filter(t => t.status === 'Active')
})
</script>

<template>
  <div class="admin-payment-list">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4 text-start">
      <div>
        <h3 class="fw-bold text-dark mb-1">Rent Payments Ledger</h3>
        <p class="text-muted small mb-0">Record incoming rent transactions, generate invoices, and print receipts.</p>
      </div>
      <div>
        <button @click="openInvoiceModal" class="btn btn-primary rounded-pill px-4 fw-semibold btn-glow-primary">
          <i class="bi bi-plus-circle me-1.5"></i> Bill Next Rent
        </button>
      </div>
    </div>

    <!-- Data Table -->
    <DataTable :headers="headers" :items="payments" searchPlaceholder="Search payment ledgers...">
      <!-- Property Flat -->
      <template #item-propertyName="{ item }">
        <div class="text-start">
          <span class="fw-semibold text-dark d-block" style="font-size: 0.9rem;">{{ item.propertyName }}</span>
          <span class="badge bg-light text-dark border small mt-1">{{ item.unitName }}</span>
        </div>
      </template>

      <!-- Amount -->
      <template #item-amount="{ item }">
        <span class="fw-bold text-dark">{{ formatRent(item.amount) }}</span>
      </template>

      <!-- Payment Date -->
      <template #item-paymentDate="{ item }">
        <span class="text-secondary small">{{ item.paymentDate || '—' }}</span>
      </template>

      <!-- Method -->
      <template #item-method="{ item }">
        <span v-if="item.method" class="badge bg-light text-dark border px-2 py-1.5 fw-medium">
          {{ item.method }}
        </span>
        <span v-else class="text-muted">—</span>
      </template>

      <!-- Status -->
      <template #item-status="{ item }">
        <span :class="['badge rounded-pill px-3 py-1.5 fw-semibold', 
          item.status === 'Paid' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger']">
          {{ item.status }}
        </span>
      </template>

      <!-- Action -->
      <template #item-action="{ item }">
        <div class="text-end">
          <button 
            v-if="item.status === 'Due'" 
            @click="openRecordModal(item)" 
            class="btn btn-sm btn-outline-primary rounded-pill px-3 fw-semibold"
          >
            Log Payment
          </button>
          <span v-else class="text-success small fw-medium">
            <i class="bi bi-patch-check-fill text-success fs-7"></i> Reconciled
          </span>
        </div>
      </template>
    </DataTable>

    <!-- Modal: Record Payment -->
    <div v-if="showRecordModal" class="modal-backdrop fade show" style="z-index: 1040;"></div>
    <div v-if="showRecordModal" class="modal fade show d-block" style="z-index: 1050;" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content border-0 rounded-4 shadow-lg text-start">
          <div class="modal-header border-bottom py-3 px-4">
            <h5 class="modal-title fw-bold text-dark">Log Offline Payment</h5>
            <button type="button" class="btn-close" @click="showRecordModal = false"></button>
          </div>
          
          <form @submit.prevent="handleRecordPayment">
            <div class="modal-body py-4 px-4">
              <p class="text-muted small mb-4">Record offline payment method for <strong>{{ selectedPayment?.tenantName }}</strong>, for {{ selectedPayment?.month }}.</p>
              
              <div class="mb-3">
                <label class="form-label fw-semibold small text-muted">Receipt Amount</label>
                <input type="text" class="form-control rounded-pill border-light-subtle ps-3 text-dark fw-bold" :value="formatRent(selectedPayment?.amount)" disabled>
              </div>

              <div class="mb-3">
                <label class="form-label fw-semibold small text-muted">Payment Channel</label>
                <select v-model="payMethod" class="form-select rounded-pill border-light-subtle" required>
                  <option value="bKash">bKash (Mobile Wallet)</option>
                  <option value="Nagad">Nagad (Mobile Wallet)</option>
                  <option value="Card">Visa / MasterCard</option>
                  <option value="Bank">Bank Deposit</option>
                  <option value="Cash">Cash in Hand</option>
                </select>
              </div>
            </div>
            
            <div class="modal-footer border-top py-3 px-4">
              <button type="submit" class="btn btn-primary rounded-pill px-4 fw-semibold btn-glow-primary">
                Record Payment
              </button>
              <button type="button" class="btn btn-outline-secondary rounded-pill px-4" @click="showRecordModal = false">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Modal: Bill Next Rent -->
    <div v-if="showInvoiceModal" class="modal-backdrop fade show" style="z-index: 1040;"></div>
    <div v-if="showInvoiceModal" class="modal fade show d-block" style="z-index: 1050; overflow-y: auto;" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content border-0 rounded-4 shadow-lg text-start">
          <div class="modal-header border-bottom py-3 px-4">
            <h5 class="modal-title fw-bold text-dark">Invoice Rental Month</h5>
            <button type="button" class="btn-close" @click="showInvoiceModal = false"></button>
          </div>
          
          <form @submit.prevent="handleGenerateInvoice">
            <div class="modal-body py-4 px-4">
              <p class="text-muted small mb-4">Generate rent invoice dues for a tenant for the specified calendar month.</p>
              
              <div class="row g-3">
                <!-- Tenant Selector -->
                <div class="col-12">
                  <label class="form-label fw-semibold small text-muted">Select Tenant</label>
                  <select v-model="selectedTenantId" @change="handleTenantChange" class="form-select rounded-pill border-light-subtle" required>
                    <option value="" disabled>Choose Tenant</option>
                    <option v-for="t in activeTenants" :key="t.id" :value="t.id">
                      {{ t.name }} - {{ t.propertyName }} ({{ t.unitName }})
                    </option>
                  </select>
                </div>
                <!-- Period -->
                <div class="col-12 col-md-6">
                  <label class="form-label fw-semibold small text-muted">Rent Month</label>
                  <input v-model="invoicePeriod" type="text" class="form-control rounded-pill border-light-subtle ps-3" placeholder="e.g. July 2026" required>
                </div>
                <!-- Amount -->
                <div class="col-12 col-md-6">
                  <label class="form-label fw-semibold small text-muted">Rent Amount (৳)</label>
                  <input v-model="invoiceAmount" type="number" class="form-control rounded-pill border-light-subtle ps-3" required>
                </div>
              </div>
            </div>
            
            <div class="modal-footer border-top py-3 px-4">
              <button type="submit" class="btn btn-primary rounded-pill px-4 fw-semibold btn-glow-primary">
                Issue Invoice
              </button>
              <button type="button" class="btn btn-outline-secondary rounded-pill px-4" @click="showInvoiceModal = false">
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
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1) !important;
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
