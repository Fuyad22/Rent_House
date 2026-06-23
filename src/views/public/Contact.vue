<script setup>
import { ref } from 'vue'

const cName = ref('')
const cEmail = ref('')
const cSubject = ref('')
const cMessage = ref('')
const messageSuccess = ref(false)

const handleSendMessage = () => {
  if (!cName.value || !cEmail.value || !cSubject.value || !cMessage.value) {
    alert('Please fill out all fields!')
    return
  }

  messageSuccess.value = true
  cName.value = ''
  cEmail.value = ''
  cSubject.value = ''
  cMessage.value = ''

  setTimeout(() => {
    messageSuccess.value = false
  }, 6000)
}
</script>

<template>
  <div class="contact-view py-5 bg-white">
    <div class="container animate-fade-in text-center text-md-start">
      <!-- Title Block -->
      <div class="text-center mb-5 animate-fade-in">
        <span class="badge bg-primary-subtle text-primary border border-primary px-3 py-2 rounded-pill fw-semibold mb-3">
          Get In Touch
        </span>
        <h2 class="fw-bold text-dark mt-1">Contact Our Letting Team</h2>
        <p class="text-muted small mx-auto" style="max-width: 500px;">
          Have inquiries regarding properties, rental payments, or portal accounts? Send us a ticket.
        </p>
      </div>

      <div class="row g-5">
        <!-- Inquiry Form -->
        <div class="col-12 col-lg-7 text-start">
          <div class="card border-0 shadow-sm rounded-4 p-4 p-md-5 border bg-light-subtle">
            <h5 class="fw-bold text-dark mb-2">Write Us a Message</h5>
            <p class="text-muted small mb-4">We usually respond within 12-24 business hours.</p>

            <!-- Success Alert -->
            <div v-if="messageSuccess" class="alert alert-success border-0 rounded-3 p-3 mb-4 animate-fade-in" role="alert">
              <h6 class="alert-heading fw-bold d-flex align-items-center gap-2 mb-1">
                <i class="bi bi-send-check-fill text-success fs-5"></i> Inquiry Registered!
              </h6>
              <p class="mb-0 small text-success">
                Thank you! Your message has been logged. Our helpdesk team will contact you shortly.
              </p>
            </div>

            <form @submit.prevent="handleSendMessage">
              <div class="row g-3">
                <!-- Name -->
                <div class="col-12 col-md-6">
                  <label class="form-label fw-semibold small text-muted">Full Name</label>
                  <input 
                    v-model="cName" 
                    type="text" 
                    class="form-control rounded-pill border-light-subtle ps-3" 
                    placeholder="e.g. Ahmed Rafiq" 
                    required
                  >
                </div>
                <!-- Email -->
                <div class="col-12 col-md-6">
                  <label class="form-label fw-semibold small text-muted">Email Address</label>
                  <input 
                    v-model="cEmail" 
                    type="email" 
                    class="form-control rounded-pill border-light-subtle ps-3" 
                    placeholder="e.g. ahmed@gmail.com" 
                    required
                  >
                </div>
                <!-- Subject -->
                <div class="col-12">
                  <label class="form-label fw-semibold small text-muted">Subject / Topic</label>
                  <input 
                    v-model="cSubject" 
                    type="text" 
                    class="form-control rounded-pill border-light-subtle ps-3" 
                    placeholder="e.g. Agreement issue, payment problem..." 
                    required
                  >
                </div>
                <!-- Message -->
                <div class="col-12">
                  <label class="form-label fw-semibold small text-muted">Your Message</label>
                  <textarea 
                    v-model="cMessage" 
                    rows="5" 
                    class="form-control rounded-4 border-light-subtle ps-3 pt-3" 
                    placeholder="Describe your issue or questions..." 
                    required
                  ></textarea>
                </div>
                <!-- Submit -->
                <div class="col-12 mt-4">
                  <button type="submit" class="btn btn-primary rounded-pill px-4 py-2.5 fw-semibold btn-glow-primary">
                    <i class="bi bi-send me-1.5"></i> Dispatch Message
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <!-- Sidebar Info -->
        <div class="col-12 col-lg-5 text-start">
          <div class="mb-4">
            <h5 class="fw-bold text-dark mb-4">Support Channels</h5>
            
            <div class="d-flex gap-3 mb-4">
              <div class="bg-primary-subtle text-primary rounded-circle p-2.5 d-flex align-items-center justify-content-center" style="width: 46px; height: 46px; flex-shrink: 0;">
                <i class="bi bi-geo-alt-fill fs-5 text-primary"></i>
              </div>
              <div>
                <h6 class="fw-bold mb-1">Office Location</h6>
                <p class="text-muted small mb-0">
                  Software Engineering Department, Institute of Information Technology, University of Dhaka, Dhaka-1000.
                </p>
              </div>
            </div>

            <div class="d-flex gap-3 mb-4">
              <div class="bg-success-subtle text-success rounded-circle p-2.5 d-flex align-items-center justify-content-center" style="width: 46px; height: 46px; flex-shrink: 0;">
                <i class="bi bi-telephone-fill fs-5 text-success"></i>
              </div>
              <div>
                <h6 class="fw-bold mb-1">Telephone Hotlines</h6>
                <p class="text-muted small mb-0">+880 2-9661900 (Office)</p>
                <p class="text-muted small mb-0">+880 1711-223344 (Hotline)</p>
              </div>
            </div>

            <div class="d-flex gap-3 mb-4">
              <div class="bg-warning-subtle text-warning rounded-circle p-2.5 d-flex align-items-center justify-content-center" style="width: 46px; height: 46px; flex-shrink: 0;">
                <i class="bi bi-clock-fill fs-5 text-warning"></i>
              </div>
              <div>
                <h6 class="fw-bold mb-1">Business Hours</h6>
                <p class="text-muted small mb-0">Sunday - Thursday: 09:00 AM - 05:00 PM</p>
                <p class="text-muted small mb-0">Friday - Saturday: Closed (Online tickets only)</p>
              </div>
            </div>
          </div>

          <!-- Stylized Mock Map Placeholder -->
          <div class="rounded-4 overflow-hidden shadow-sm border position-relative" style="height: 220px;">
            <div class="position-absolute w-100 h-100 bg-light d-flex flex-column align-items-center justify-content-center text-center p-4">
              <i class="bi bi-map text-primary display-6 mb-2"></i>
              <h6 class="fw-bold text-dark mb-1">Interactive Campus Map</h6>
              <p class="text-muted small mb-0 mx-auto" style="max-width: 250px;">DU IIT Building, University of Dhaka, Bangladesh</p>
              <a href="https://maps.google.com" target="_blank" class="btn btn-outline-primary btn-sm rounded-pill mt-3 px-3">Open Google Maps</a>
            </div>
            <!-- We display an overlay or abstract visual for the map -->
            <div class="opacity-15 w-100 h-100 bg-grid-pattern bg-primary"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.p-2\.5 {
  padding: 0.625rem;
}
.bg-light-subtle {
  background-color: #f8fafc !important;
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
.bg-grid-pattern {
  background-image: radial-gradient(white 1px, transparent 1px);
  background-size: 16px 16px;
}
.form-control:focus, .form-select:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
</style>
