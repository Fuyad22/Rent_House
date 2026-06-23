<script setup>
import { ref, computed } from 'vue'
import { useRentStore } from '@/store/rentStore'
import DataTable from '@/components/DataTable.vue'

const rentStore = useRentStore()

const headers = [
  { text: 'Staff Name', value: 'name' },
  { text: 'Contact Phone', value: 'phone' },
  { text: 'Job Role', value: 'role' },
  { text: 'Salary (Monthly)', value: 'salary' },
  { text: 'Daily Attendance', value: 'attendance' },
  { text: 'Staff Status', value: 'status' },
  { text: 'Actions', value: 'action', sortable: false }
]

const staffList = computed(() => rentStore.staff)

const showAddModal = ref(false)
const showSalaryModal = ref(false)
const isEditing = ref(false)

// Form fields
const staffForm = ref({
  id: '',
  name: '',
  phone: '',
  role: 'Technician',
  salary: 10000
})

const salaryPayment = ref({
  staffId: '',
  staffName: '',
  month: 'June 2026',
  amount: 0
})

const openAddModal = () => {
  isEditing.value = false
  staffForm.value = {
    id: '',
    name: '',
    phone: '',
    role: 'Technician',
    salary: 12000
  }
  showAddModal.value = true
}

const openEditModal = (staff) => {
  isEditing.value = true
  staffForm.value = { ...staff }
  showAddModal.value = true
}

const submitStaffForm = () => {
  if (!staffForm.value.name || !staffForm.value.phone) {
    alert('Please fill out all required fields.')
    return
  }
  
  if (isEditing.value) {
    rentStore.editStaff(staffForm.value)
    alert('Staff profile updated successfully.')
  } else {
    rentStore.addStaff(staffForm.value)
    alert('New staff profile created successfully.')
  }
  showAddModal.value = false
}

const toggleAttendance = (staff) => {
  const newStatus = staff.attendance === 'Present' ? 'Absent' : 'Present'
  rentStore.updateStaffAttendance(staff.id, newStatus)
}

const openSalaryModal = (staff) => {
  salaryPayment.value = {
    staffId: staff.id,
    staffName: staff.name,
    month: 'June 2026',
    amount: staff.salary
  }
  showSalaryModal.value = true
}

const submitSalaryPayment = () => {
  rentStore.payStaffSalary(salaryPayment.value.staffId, {
    month: salaryPayment.value.month,
    amount: salaryPayment.value.amount
  })
  alert(`Successfully logged ৳${salaryPayment.value.amount} salary disbursement for ${salaryPayment.value.staffName}.`)
  showSalaryModal.value = false
}

const formatCurrency = (val) => {
  return new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 })
    .format(val)
    .replace('BDT', '৳')
    .trim()
}
</script>

<template>
  <div class="admin-staff-list animate-fade-in">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4 text-start">
      <div>
        <h3 class="fw-bold text-dark mb-1">Staff Management</h3>
        <p class="text-muted small mb-0">Manage building staff profiles, record daily attendance, and track monthly salary logs.</p>
      </div>
      <button @click="openAddModal" class="btn btn-primary rounded-pill px-4 fw-semibold shadow-sm btn-glow-primary">
        <i class="bi bi-plus-circle me-1.5"></i> Add Staff Member
      </button>
    </div>

    <!-- Stats row -->
    <div class="row g-4 mb-4 text-start">
      <div class="col-12 col-md-4">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white d-flex flex-row align-items-center gap-3">
          <div class="p-3 rounded-circle bg-primary-subtle text-primary">
            <i class="bi bi-people-fill fs-3"></i>
          </div>
          <div>
            <h6 class="text-muted mb-0 small">Total Staff</h6>
            <h3 class="fw-bold mb-0">{{ staffList.length }} Members</h3>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white d-flex flex-row align-items-center gap-3">
          <div class="p-3 rounded-circle bg-success-subtle text-success">
            <i class="bi bi-calendar-check-fill fs-3"></i>
          </div>
          <div>
            <h6 class="text-muted mb-0 small">Present Today</h6>
            <h3 class="fw-bold mb-0">{{ staffList.filter(s => s.attendance === 'Present').length }} Members</h3>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white d-flex flex-row align-items-center gap-3">
          <div class="p-3 rounded-circle bg-warning-subtle text-warning">
            <i class="bi bi-wallet-fill fs-3"></i>
          </div>
          <div>
            <h6 class="text-muted mb-0 small">Monthly Payroll Estimate</h6>
            <h3 class="fw-bold mb-0">{{ formatCurrency(staffList.reduce((sum, s) => sum + s.salary, 0)) }}</h3>
          </div>
        </div>
      </div>
    </div>

    <!-- Data Table -->
    <DataTable :headers="headers" :items="staffList" searchPlaceholder="Search staff by name or role...">
      <!-- Name -->
      <template #item-name="{ item }">
        <div class="d-flex align-items-center gap-2 text-start">
          <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style="width: 32px; height: 32px; font-size: 0.85rem;">
            {{ item.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() }}
          </div>
          <div>
            <strong class="text-dark d-block" style="font-size: 0.9rem;">{{ item.name }}</strong>
            <small class="text-muted" style="font-size: 0.75rem;">ID: {{ item.id }}</small>
          </div>
        </div>
      </template>

      <!-- Salary -->
      <template #item-salary="{ item }">
        <span class="fw-bold text-dark">{{ formatCurrency(item.salary) }}</span>
      </template>

      <!-- Attendance Toggle -->
      <template #item-attendance="{ item }">
        <div class="text-start">
          <button 
            @click="toggleAttendance(item)" 
            :class="['btn btn-sm px-3 rounded-pill fw-semibold', 
              item.attendance === 'Present' ? 'btn-success bg-success' : 'btn-danger bg-danger']"
            style="font-size: 0.75rem;"
          >
            <i :class="['bi me-1', item.attendance === 'Present' ? 'bi-check-circle-fill' : 'bi-x-circle-fill']"></i>
            {{ item.attendance }}
          </button>
        </div>
      </template>

      <!-- Status -->
      <template #item-status="{ item }">
        <span :class="['badge rounded-pill px-3 py-1.5 fw-semibold', 
          item.status === 'Active' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger']">
          {{ item.status }}
        </span>
      </template>

      <!-- Actions -->
      <template #item-action="{ item }">
        <div class="d-flex justify-content-end gap-2">
          <button @click="openSalaryModal(item)" class="btn btn-outline-warning btn-sm rounded-pill px-3" title="Record Salary Pay">
            <i class="bi bi-cash me-1"></i> Disburse
          </button>
          <button @click="openEditModal(item)" class="btn btn-outline-primary btn-sm rounded-pill px-3" title="Edit Profile">
            <i class="bi bi-pencil me-1"></i> Edit
          </button>
        </div>
      </template>
    </DataTable>

    <!-- Modal: Add/Edit Staff -->
    <div v-if="showAddModal" class="modal-backdrop fade show" style="z-index: 1040;"></div>
    <div v-if="showAddModal" class="modal fade show d-block text-start" style="z-index: 1050;" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content border-0 rounded-4 shadow">
          <div class="modal-header border-bottom py-3 px-4">
            <h5 class="modal-title fw-bold text-dark">
              <i class="bi bi-person-badge-fill text-primary me-2"></i>
              {{ isEditing ? 'Edit Staff Profile' : 'Add Staff Member' }}
            </h5>
            <button type="button" class="btn-close" @click="showAddModal = false"></button>
          </div>
          <div class="modal-body p-4">
            <form @submit.prevent="submitStaffForm">
              <div class="mb-3">
                <label class="form-label small fw-semibold text-secondary">Full Name</label>
                <input v-model="staffForm.name" type="text" class="form-control rounded-pill ps-3" placeholder="Enter full name" required>
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold text-secondary">Phone Number</label>
                <input v-model="staffForm.phone" type="tel" class="form-control rounded-pill ps-3" placeholder="+880 1XXXXXXXXX" required>
              </div>
              <div class="row mb-3">
                <div class="col-6">
                  <label class="form-label small fw-semibold text-secondary">Job Role</label>
                  <select v-model="staffForm.role" class="form-select rounded-pill ps-3">
                    <option value="Technician">Technician</option>
                    <option value="Plumber">Plumber</option>
                    <option value="Electrician">Electrician</option>
                    <option value="Security Guard">Security Guard</option>
                    <option value="Cleaner">Cleaner</option>
                    <option value="Manager">Manager</option>
                  </select>
                </div>
                <div class="col-6">
                  <label class="form-label small fw-semibold text-secondary">Monthly Salary (৳)</label>
                  <input v-model.number="staffForm.salary" type="number" class="form-control rounded-pill ps-3" placeholder="Salary in BDT" required>
                </div>
              </div>
              <button type="submit" class="btn btn-primary w-100 rounded-pill py-2.5 fw-semibold mt-3 btn-glow-primary">
                {{ isEditing ? 'Save Changes' : 'Register Staff' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal: Salary Payout -->
    <div v-if="showSalaryModal" class="modal-backdrop fade show" style="z-index: 1040;"></div>
    <div v-if="showSalaryModal" class="modal fade show d-block text-start" style="z-index: 1050;" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered modal-sm" style="max-width: 380px;" role="document">
        <div class="modal-content border-0 rounded-4 shadow">
          <div class="modal-header border-bottom py-3 px-4">
            <h5 class="modal-title fw-bold text-dark">
              <i class="bi bi-wallet2 text-warning me-2"></i>
              Disburse Salary
            </h5>
            <button type="button" class="btn-close" @click="showSalaryModal = false"></button>
          </div>
          <div class="modal-body p-4">
            <form @submit.prevent="submitSalaryPayment">
              <div class="mb-3 text-center py-2 bg-light-subtle rounded-3 mb-4">
                <span class="small text-muted d-block">Employee</span>
                <strong class="text-dark fs-5">{{ salaryPayment.staffName }}</strong>
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold text-secondary">For Billing Month</label>
                <select v-model="salaryPayment.month" class="form-select rounded-pill ps-3">
                  <option value="May 2026">May 2026</option>
                  <option value="June 2026">June 2026</option>
                  <option value="July 2026">July 2026</option>
                </select>
              </div>
              <div class="mb-4">
                <label class="form-label small fw-semibold text-secondary">Disbursement Amount (৳)</label>
                <input v-model.number="salaryPayment.amount" type="number" class="form-control rounded-pill ps-3" required>
              </div>
              <button type="submit" class="btn btn-warning w-100 rounded-pill py-2.5 fw-semibold text-dark btn-glow-warning">
                Confirm Disbursement
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-primary-subtle {
  background-color: rgba(13, 110, 253, 0.1) !important;
}
.bg-warning-subtle {
  background-color: rgba(255, 193, 7, 0.1) !important;
}
.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1) !important;
}
.bg-light-subtle {
  background-color: #f8fafc;
  border: 1px dashed #cbd5e1;
}
.btn-glow-warning:hover {
  box-shadow: 0 0 12px rgba(255, 193, 7, 0.4);
}
</style>
