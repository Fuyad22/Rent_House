<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/store/authStore'
import { useRentStore } from '@/store/rentStore'
import StatCard from '@/components/StatCard.vue'

const authStore = useAuthStore()
const rentStore = useRentStore()

const currentUser = computed(() => authStore.currentUser)

// Get active lease details
const activeLease = computed(() => {
  if (!currentUser.value) return null
  return rentStore.getLeaseByTenantId(currentUser.value.id)
})

// Find outstanding payments
const myPayments = computed(() => {
  if (!currentUser.value) return []
  return rentStore.getPaymentsByTenantId(currentUser.value.id)
})

const duePayment = computed(() => {
  return myPayments.value.find(p => p.status === 'Due')
})

const myMaintenance = computed(() => {
  if (!currentUser.value) return []
  return rentStore.getMaintenanceByTenantId(currentUser.value.id)
})

const myComplaints = computed(() => {
  if (!currentUser.value) return []
  return rentStore.getComplaintsByTenantId(currentUser.value.id)
})

// Formatting currency helper
const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}

// Compute dynamic activities timeline (university requirements: Rent Paid, Complaint Resolved, Lease Updated)
const activities = computed(() => {
  const list = []
  
  // Paid Payments
  myPayments.value.filter(p => p.status === 'Paid').forEach(p => {
    list.push({
      id: `p-${p.id}`,
      icon: 'bi-check-circle-fill text-success',
      title: `Rent Paid for ${p.month}`,
      desc: `Processed via ${p.method} on ${p.paymentDate}`,
      time: p.paymentDate
    })
  })

  // Due Payments
  if (duePayment.value) {
    list.push({
      id: `pd-${duePayment.value.id}`,
      icon: 'bi-exclamation-circle-fill text-danger',
      title: `Rent Due for ${duePayment.value.month}`,
      desc: `Rent invoice of ${formatRent(duePayment.value.amount)} is pending payment.`,
      time: duePayment.value.dueDate
    })
  }

  // Resolved Maintenance
  myMaintenance.value.filter(m => m.status === 'Resolved').forEach(m => {
    list.push({
      id: `m-${m.id}`,
      icon: 'bi-wrench-adjustable-circle-fill text-success',
      title: `Maintenance Ticket Resolved: ${m.title}`,
      desc: `Marked resolved by ${m.assignedStaff}`,
      time: m.dateSubmitted
    })
  })

  // Complaints Replied
  myComplaints.value.filter(c => c.status === 'Replied').forEach(c => {
    list.push({
      id: `c-${c.id}`,
      icon: 'bi-chat-left-check-fill text-primary',
      title: `Complaint Answered: ${c.title}`,
      desc: `Property manager: "${c.reply.substring(0, 40)}..."`,
      time: c.dateSubmitted
    })
  })

  // Lease Status
  if (activeLease.value) {
    list.push({
      id: 'lease-init',
      icon: 'bi-file-earmark-check-fill text-primary',
      title: 'Lease Contract Verified',
      desc: `Lease assigned to flat ${activeLease.value.unitName} until ${activeLease.value.endDate}`,
      time: activeLease.value.startDate
    })
  }

  return list.sort((a, b) => new Date(b.time) - new Date(a.time))
})
</script>

<template>
  <div class="tenant-dashboard text-start">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">Welcome back, {{ currentUser?.name }}!</h3>
      <p class="text-muted small mb-0">Overview of your tenancy, billing payments dues, and repair tickets.</p>
    </div>

    <!-- Stat cards -->
    <div class="row g-4 mb-4">
      <!-- Current rent card -->
      <div class="col-12 col-md-4">
        <StatCard 
          title="Current Flat Rent" 
          :value="formatRent(activeLease ? activeLease.rentAmount : 0)" 
          icon="bi-house-door" 
          theme="primary"
          trend="Monthly rate basis"
          :trendUp="true"
          trendLabel=""
        />
      </div>

      <!-- Outstanding balance card -->
      <div class="col-12 col-md-4">
        <StatCard 
          title="Outstanding Due" 
          :value="duePayment ? formatRent(duePayment.amount) : '৳0'" 
          icon="bi-cash-coin" 
          :theme="duePayment ? 'danger' : 'success'"
          :trend="duePayment ? `Due by July 01, 2026` : 'Account is fully paid'"
          :trendUp="!duePayment"
          trendLabel=""
        />
      </div>

      <!-- Lease Status card -->
      <div class="col-12 col-md-4">
        <StatCard 
          title="Lease Agreement" 
          :value="activeLease ? activeLease.status : 'None'" 
          icon="bi-file-earmark-ruled" 
          theme="info"
          :trend="activeLease ? `Expires: ${activeLease.endDate}` : 'No active contract'"
          :trendUp="true"
          trendLabel=""
        />
      </div>
    </div>

    <!-- Main Content split grid -->
    <div class="row g-4">
      <!-- Activity logs and updates timeline -->
      <div class="col-12 col-lg-7">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <h5 class="fw-bold text-dark mb-1">Recent Activities Log</h5>
          <p class="text-muted small mb-4">Chronological log of transactions, repairs, and complaints.</p>

          <div class="timeline position-relative mt-2">
            <div v-if="activities.length === 0" class="py-5 text-center text-muted">
              <i class="bi bi-clock-history fs-3 mb-2 d-block"></i>
              No records in logs database.
            </div>
            
            <div 
              v-for="act in activities" 
              :key="act.id" 
              class="timeline-item d-flex gap-3 mb-4 animate-fade-in"
            >
              <div class="timeline-badge bg-light rounded-circle p-1 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 38px; height: 38px;">
                <i :class="['bi', act.icon, 'fs-5']"></i>
              </div>
              <div class="border-bottom border-light pb-3 w-100">
                <h6 class="fw-bold text-dark mb-1" style="font-size: 0.9rem;">{{ act.title }}</h6>
                <p class="mb-1 text-muted small">{{ act.desc }}</p>
                <small class="text-secondary style-small" style="font-size: 0.7rem;">Logged date: {{ act.time }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action hub & announcements -->
      <div class="col-12 col-lg-5">
        <!-- Pay Rent CTA -->
        <div class="card border-0 shadow-sm rounded-4 p-4 text-white bg-primary mb-4 position-relative overflow-hidden">
          <div class="position-absolute bg-grid-pattern opacity-10 w-100 h-100 top-0 start-0"></div>
          <div class="z-3 position-relative">
            <h5 class="fw-bold mb-2">Rent Payment Hub</h5>
            <template v-if="duePayment">
              <p class="small opacity-90 mb-4">
                You have an outstanding rent balance of <strong>{{ formatRent(duePayment.amount) }}</strong> due for payment.
              </p>
              <router-link :to="{ name: 'tenant-pay-rent' }" class="btn btn-light rounded-pill px-4 fw-bold text-primary w-100">
                Pay Rent Now
              </router-link>
            </template>
            <template v-else>
              <p class="small opacity-90 mb-4">
                All rent dues have been cleared! Your next invoice will be issued on the 1st of the next month.
              </p>
              <button class="btn btn-outline-light rounded-pill px-4 fw-bold w-100" disabled>
                Up to Date
              </button>
            </template>
          </div>
        </div>

        <!-- Submit maintenance card -->
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white text-start">
          <h5 class="fw-bold text-dark mb-2">Submit Repair Request</h5>
          <p class="text-muted small mb-4">Experiencing plumbing, heating, or wiring problems in your flat? Submit a request.</p>
          <router-link :to="{ name: 'tenant-maintenance' }" class="btn btn-outline-primary rounded-pill px-4 py-2 fw-semibold w-100">
            <i class="bi bi-wrench me-1.5"></i> File Repair Request
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-light-subtle {
  background-color: #f8fafc !important;
}
.timeline::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 19px;
  bottom: 0;
  width: 2px;
  background-color: #f1f5f9;
}
.timeline-item {
  position: relative;
  z-index: 2;
}
.bg-grid-pattern {
  background-image: radial-gradient(white 1px, transparent 1px);
  background-size: 16px 16px;
}
.z-3 {
  z-index: 3;
}
.ms-1\.5 {
  margin-left: 0.375rem;
}
</style>
