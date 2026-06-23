<script setup>
import { computed } from 'vue'
import { useRentStore } from '@/store/rentStore'
import StatCard from '@/components/StatCard.vue'

// Import Chart.js components
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const rentStore = useRentStore()

// Summary metrics
const totalPropertiesCount = computed(() => rentStore.properties.length)
const totalTenantsCount = computed(() => rentStore.tenants.filter(t => t.status === 'Active').length)

// Calculate revenue and due amounts
const monthlyRevenue = computed(() => {
  return rentStore.payments
    .filter(p => p.status === 'Paid' && p.month === 'June 2026')
    .reduce((sum, p) => sum + p.amount, 0)
})

const duePaymentsTotal = computed(() => {
  return rentStore.payments
    .filter(p => p.status === 'Due')
    .reduce((sum, p) => sum + p.amount, 0)
})

// Formatting currency
const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}

// Chart.js Setup
const chartData = {
  labels: ['Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026', 'May 2026', 'Jun 2026'],
  datasets: [
    {
      label: 'Monthly Revenue (৳)',
      backgroundColor: '#0D6EFD',
      borderColor: '#0b5ed7',
      borderRadius: 6,
      data: [350000, 390000, 420000, 400000, 430000, 450000] // Initial baseline + mock updates
    }
  ]
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      grid: {
        color: '#f1f5f9'
      },
      ticks: {
        callback: function(value) {
          return '৳' + value / 1000 + 'k';
        }
      }
    },
    x: {
      grid: {
        display: false
      }
    }
  }
}

// Recent transactions list
const recentPayments = computed(() => {
  return [...rentStore.payments]
    .sort((a, b) => {
      if (a.paymentDate && b.paymentDate) return new Date(b.paymentDate) - new Date(a.paymentDate)
      return a.status === 'Due' ? -1 : 1
    })
    .slice(0, 5)
})

// Urgent Maintenance tickets
const pendingMaintenance = computed(() => {
  return rentStore.maintenance.filter(m => m.status !== 'Resolved').slice(0, 3)
})

const activeVisitorsCount = computed(() => {
  return rentStore.visitors.filter(v => v.status === 'Checked In').length
})

const recentLogs = computed(() => {
  return rentStore.activityLogs.slice(0, 4)
})
</script>

<template>
  <div class="admin-dashboard">
    <!-- Header Page title -->
    <div class="d-flex justify-content-between align-items-center mb-4 text-start">
      <div>
        <h3 class="fw-bold text-dark mb-1">Performance Dashboard</h3>
        <p class="text-muted small mb-0">Overview of properties, tenancy metrics, and monthly financial collections.</p>
      </div>
      <div class="d-flex gap-2">
        <router-link :to="{ name: 'admin-properties-add' }" class="btn btn-primary btn-sm rounded-pill px-3 fw-semibold btn-glow-primary">
          <i class="bi bi-plus-circle me-1"></i> Add Property
        </router-link>
      </div>
    </div>

    <!-- Stat Cards Row -->
    <div class="row g-4 mb-4">
      <div class="col-12 col-sm-6 col-lg-3">
        <StatCard 
          title="Total Properties" 
          :value="totalPropertiesCount" 
          icon="bi-building" 
          theme="primary"
          trend="+15%"
          :trendUp="true"
        />
      </div>
      <div class="col-12 col-sm-6 col-lg-3">
        <StatCard 
          title="Active Tenants" 
          :value="totalTenantsCount" 
          icon="bi-people" 
          theme="success"
          trend="+8%"
          :trendUp="true"
        />
      </div>
      <div class="col-12 col-sm-6 col-lg-3">
        <StatCard 
          title="June Revenue" 
          :value="formatRent(monthlyRevenue)" 
          icon="bi-cash-stack" 
          theme="warning"
          trend="+22%"
          :trendUp="true"
        />
      </div>
      <div class="col-12 col-sm-6 col-lg-3">
        <StatCard 
          title="Outstanding Dues" 
          :value="formatRent(duePaymentsTotal)" 
          icon="bi-exclamation-circle" 
          theme="danger"
          trend="-5%"
          :trendUp="false"
        />
      </div>
    </div>

    <div class="row g-4 mb-4">
      <!-- Chart Area -->
      <div class="col-12 col-xl-8 text-start">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
          <h5 class="fw-bold text-dark mb-1">Financial Collections Overview</h5>
          <p class="text-muted small mb-4">Comparison of monthly rent aggregated across all units.</p>
          <div style="height: 300px;">
            <Bar :data="chartData" :options="chartOptions" />
          </div>
        </div>
      </div>

      <!-- Quick Maintenance Panel -->
      <div class="col-12 col-xl-4 text-start">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="fw-bold text-dark mb-0">Active Repairs</h5>
            <router-link :to="{ name: 'admin-maintenance' }" class="small text-decoration-none">View all</router-link>
          </div>
          <p class="text-muted small mb-4">Pending and in-progress service requests from building flats.</p>

          <div class="d-flex flex-column gap-3">
            <div v-if="pendingMaintenance.length === 0" class="py-5 text-center text-muted">
              <i class="bi bi-emoji-smile fs-3 mb-2 d-block"></i>
              No active repair requests.
            </div>
            <div v-for="ticket in pendingMaintenance" :key="ticket.id" class="p-3 border rounded-3 bg-light-subtle position-relative">
              <span :class="['position-absolute top-3 end-3 badge rounded-pill px-2 py-1', 
                ticket.priority === 'High' ? 'bg-danger-subtle text-danger' : 
                ticket.priority === 'Medium' ? 'bg-warning-subtle text-warning' : 'bg-secondary-subtle text-secondary']" style="font-size: 0.65rem;">
                {{ ticket.priority }} Priority
              </span>
              <h6 class="fw-bold text-dark mb-1 text-truncate pe-5" style="font-size: 0.9rem;">{{ ticket.title }}</h6>
              <small class="text-muted d-block mb-2">{{ ticket.propertyName }} &middot; {{ ticket.unitName }}</small>
              <div class="d-flex justify-content-between align-items-center">
                <span :class="['badge py-1 px-2.5', 
                  ticket.status === 'Pending' ? 'bg-warning text-dark' : 'bg-primary text-white']" style="font-size: 0.7rem;">
                  {{ ticket.status }}
                </span>
                <small class="text-muted small" style="font-size: 0.7rem;">Submitted: {{ ticket.dateSubmitted }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Real-Time Security Operations Board -->
    <div class="row g-4 mb-4 text-start animate-fade-in">
      <!-- Active Visitors Widget -->
      <div class="col-12 col-lg-4">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="fw-bold text-dark mb-0">Active Guests</h5>
            <router-link :to="{ name: 'admin-visitors' }" class="small text-decoration-none">View Logs</router-link>
          </div>
          <p class="text-muted small mb-4">Real-time visitor logs currently inside building complexes.</p>
          
          <div class="text-center py-4 bg-light-subtle rounded-3 mb-3">
            <h1 class="display-3 fw-extrabold text-primary mb-1">{{ activeVisitorsCount }}</h1>
            <span class="text-muted small uppercase fw-bold" style="font-size: 0.7rem; letter-spacing: 0.05em;">Checked-In Visitors</span>
          </div>
          
          <div class="d-flex flex-column gap-2" style="font-size: 0.8rem;">
            <div v-for="guest in rentStore.visitors.filter(v => v.status === 'Checked In').slice(0, 2)" :key="guest.id" class="d-flex justify-content-between border-bottom pb-2">
              <span class="text-dark fw-semibold">{{ guest.name }}</span>
              <span class="badge bg-primary rounded-pill">{{ guest.unitName }}</span>
            </div>
            <div v-if="activeVisitorsCount === 0" class="text-center text-muted small py-2">
              No active guests registered.
            </div>
          </div>
        </div>
      </div>

      <!-- Activity logs summary widget -->
      <div class="col-12 col-lg-8">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="fw-bold text-dark mb-0">Recent Audit Logs</h5>
            <router-link :to="{ name: 'admin-settings' }" class="small text-decoration-none">View All Logs</router-link>
          </div>
          <p class="text-muted small mb-4">Latest system events, configurations, and administrative actions.</p>
          
          <div class="d-flex flex-column gap-3">
            <div v-for="log in recentLogs" :key="log.id" class="d-flex justify-content-between border-bottom pb-2 align-items-center" style="font-size: 0.825rem;">
              <div>
                <span class="text-dark fw-semibold d-block">{{ log.action }}</span>
                <small class="d-block text-muted" style="font-size: 0.7rem;">Operator: {{ log.user }}</small>
              </div>
              <span class="font-monospace text-secondary text-end" style="font-size: 0.725rem;">{{ log.date }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Payments Grid -->
    <div class="row g-4">
      <div class="col-12 text-start">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="fw-bold text-dark mb-0">Recent Invoices & Payments</h5>
            <router-link :to="{ name: 'admin-payments' }" class="btn btn-outline-primary btn-sm rounded-pill px-3">
              Manage Payments
            </router-link>
          </div>
          <p class="text-muted small mb-4">Latest rental receipts and outstanding rent issues.</p>

          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0" style="border: 1px solid #f1f5f9;">
              <thead class="bg-light text-muted uppercase small" style="font-size: 0.75rem;">
                <tr>
                  <th class="ps-3 py-3">Tenant</th>
                  <th class="py-3">Property / Flat</th>
                  <th class="py-3">Period</th>
                  <th class="py-3">Amount</th>
                  <th class="py-3">Payment Date</th>
                  <th class="py-3">Method</th>
                  <th class="py-3 pe-3 text-end">Status</th>
                </tr>
              </thead>
              <tbody style="font-size: 0.875rem;">
                <tr v-for="pay in recentPayments" :key="pay.id">
                  <td class="ps-3 py-3 fw-semibold text-dark">{{ pay.tenantName }}</td>
                  <td class="py-3">{{ pay.propertyName }} &middot; <span class="badge bg-light text-dark border">{{ pay.unitName }}</span></td>
                  <td class="py-3 text-secondary">{{ pay.month }}</td>
                  <td class="py-3 fw-bold text-dark">{{ formatRent(pay.amount) }}</td>
                  <td class="py-3 text-secondary">{{ pay.paymentDate || '—' }}</td>
                  <td class="py-3 text-secondary">
                    <span v-if="pay.method" class="badge bg-light text-dark border px-2 py-1">
                      {{ pay.method }}
                    </span>
                    <span v-else>—</span>
                  </td>
                  <td class="py-3 pe-3 text-end">
                    <span :class="['badge rounded-pill px-3 py-1.5 fw-semibold', 
                      pay.status === 'Paid' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger']">
                      {{ pay.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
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
.bg-light-subtle {
  background-color: #f8fafc !important;
}
.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1) !important;
}
.bg-warning-subtle {
  background-color: rgba(255, 193, 7, 0.1) !important;
}
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-secondary-subtle {
  background-color: rgba(108, 117, 125, 0.1) !important;
}
.top-3 {
  top: 1rem;
}
.end-3 {
  right: 1rem;
}
.cursor-pointer {
  cursor: pointer;
}
</style>
