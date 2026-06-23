<script setup>
import { computed } from 'vue'
import { useRentStore } from '@/store/rentStore'
import StatCard from '@/components/StatCard.vue'

// Import Chart.js
import { Doughnut, Bar } from 'vue-chartjs'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement)

const rentStore = useRentStore()

// 1. Calculate Occupancy Stats
const totalUnitsCount = computed(() => rentStore.units.length)
const occupiedUnitsCount = computed(() => rentStore.units.filter(u => u.status === 'Occupied').length)
const vacantUnitsCount = computed(() => rentStore.units.filter(u => u.status === 'Vacant').length)
const occupancyRate = computed(() => {
  if (totalUnitsCount.value === 0) return '0%'
  return Math.round((occupiedUnitsCount.value / totalUnitsCount.value) * 100) + '%'
})

// 2. Billing Stats
const totalBilled = computed(() => rentStore.payments.reduce((sum, p) => sum + p.amount, 0))
const totalCollected = computed(() => rentStore.payments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0))
const collectionEfficiency = computed(() => {
  if (totalBilled.value === 0) return '0%'
  return Math.round((totalCollected.value / totalBilled.value) * 100) + '%'
})

// 3. Maintenance Load
const openTicketsCount = computed(() => rentStore.maintenance.filter(m => m.status !== 'Resolved').length)

// Format currency helper
const formatRent = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}

// Occupancy Doughnut Data
const occupancyChartData = computed(() => ({
  labels: ['Occupied', 'Vacant'],
  datasets: [
    {
      backgroundColor: ['#198754', '#cbd5e1'],
      borderWidth: 0,
      data: [occupiedUnitsCount.value, vacantUnitsCount.value]
    }
  ]
}))

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        usePointStyle: true,
        padding: 20
      }
    }
  }
}

// Collection Stats Bar Chart
const collectionChartData = computed(() => ({
  labels: ['Total Invoiced', 'Total Collected', 'Outstanding Due'],
  datasets: [
    {
      backgroundColor: ['#0D6EFD', '#198754', '#DC3545'],
      borderRadius: 6,
      data: [
        totalBilled.value,
        totalCollected.value,
        totalBilled.value - totalCollected.value
      ]
    }
  ]
}))

const barOptions = {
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
        color: '#f8fafc'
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
</script>

<template>
  <div class="admin-reports-view">
    <!-- Header -->
    <div class="mb-4 text-start">
      <h3 class="fw-bold text-dark mb-1">Analytical Reports</h3>
      <p class="text-muted small mb-0">Financial collections efficiencies, building occupancy distributions, and service load matrices.</p>
    </div>

    <!-- Stat row -->
    <div class="row g-4 mb-4">
      <div class="col-12 col-md-4">
        <StatCard 
          title="Occupancy Rate" 
          :value="occupancyRate" 
          icon="bi-pie-chart" 
          theme="success"
          trend="Optimal occupancy level"
          :trendUp="true"
          trendLabel=""
        />
      </div>
      <div class="col-12 col-md-4">
        <StatCard 
          title="Billing Collection efficiency" 
          :value="collectionEfficiency" 
          icon="bi-currency-exchange" 
          theme="primary"
          trend="Reconciled collections ratio"
          :trendUp="true"
          trendLabel=""
        />
      </div>
      <div class="col-12 col-md-4">
        <StatCard 
          title="Maintenance Load" 
          :value="openTicketsCount" 
          icon="bi-tools" 
          theme="danger"
          trend="Active work dispatch orders"
          :trendUp="false"
          trendLabel=""
        />
      </div>
    </div>

    <!-- Charts Row -->
    <div class="row g-4 text-start">
      <!-- Finance bar chart -->
      <div class="col-12 col-lg-7">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <h5 class="fw-bold text-dark mb-1">Financial Reconciliation Efficiency</h5>
          <p class="text-muted small mb-4">Comparison of issued invoices, received payments, and remaining due balances.</p>
          <div style="height: 300px;">
            <Bar :data="collectionChartData" :options="barOptions" />
          </div>
        </div>
      </div>

      <!-- Occupancy doughnut -->
      <div class="col-12 col-lg-5">
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <h5 class="fw-bold text-dark mb-1">Flat Occupancy Breakdown</h5>
          <p class="text-muted small mb-4">Total flat inventory distribution showing ratio of occupied vs vacant units.</p>
          <div style="height: 300px;">
            <Doughnut :data="occupancyChartData" :options="doughnutOptions" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-light-subtle {
  background-color: #f8fafc !important;
}
</style>
