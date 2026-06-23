<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  theme: {
    type: String,
    default: 'primary' // 'primary', 'success', 'warning', 'danger', 'info'
  },
  trend: {
    type: String,
    default: ''
  },
  trendUp: {
    type: Boolean,
    default: true
  },
  trendLabel: {
    type: String,
    default: 'from last month'
  }
})
</script>

<template>
  <div class="card premium-card border-0 shadow-sm p-3 h-100 position-relative overflow-hidden">
    <!-- Subtitle Theme Colored Border line -->
    <div :class="`bg-${theme} position-absolute top-0 start-0 h-100`" style="width: 4px;"></div>
    
    <div class="d-flex align-items-center justify-content-between">
      <div>
        <span class="text-uppercase text-muted fw-bold tracking-wider mb-1 d-block" style="font-size: 0.725rem;">
          {{ title }}
        </span>
        <h3 class="fw-bold mb-1 text-dark">{{ value }}</h3>
        
        <!-- Trend element -->
        <div v-if="trend" class="d-flex align-items-center mt-2 gap-1.5">
          <span :class="['stat-trend', trendUp ? 'up' : 'down']">
            <i :class="trendUp ? 'bi bi-arrow-up-short' : 'bi bi-arrow-down-short'"></i>
            {{ trend }}
          </span>
          <span class="text-muted" style="font-size: 0.75rem;">{{ trendLabel }}</span>
        </div>
      </div>

      <!-- Icon Wrapper -->
      <div :class="`bg-${theme}-subtle text-${theme} rounded-3 p-3 d-flex align-items-center justify-content-center`" style="width: 52px; height: 52px;">
        <i :class="['bi', icon, 'fs-3']"></i>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tracking-wider {
  letter-spacing: 0.05em;
}
.bg-primary-subtle {
  background-color: rgba(13, 110, 253, 0.1) !important;
}
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-warning-subtle {
  background-color: rgba(255, 193, 7, 0.1) !important;
}
.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1) !important;
}
.bg-info-subtle {
  background-color: rgba(13, 202, 240, 0.1) !important;
}
.text-info {
  color: #0dcaf0 !important;
}
.bg-info {
  background-color: #0dcaf0 !important;
}
.gap-1\.5 {
  gap: 0.375rem;
}
</style>
