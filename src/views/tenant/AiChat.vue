<script setup>
import { ref, nextTick } from 'vue'

const messages = ref([
  { sender: 'AI', text: 'Hello! I am your RentHouse virtual assistant. How can I help you with your flat, billing, or lease agreements today?', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
])

const userInput = ref('')
const isTyping = ref(false)
const chatContainer = ref(null)

const handleSendMessage = async () => {
  if (!userInput.value.trim()) return
  
  const userText = userInput.value
  userInput.value = ''
  
  // Add user message
  messages.value.push({
    sender: 'User',
    text: userText,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })
  
  // Scroll chat
  scrollToBottom()
  
  // Simulate AI Typing
  isTyping.value = true
  await new Promise(resolve => setTimeout(resolve, 800))
  
  // Heuristic reply matching
  const textLower = userText.toLowerCase()
  let replyText = "I understand you have a question regarding that. In our RentHouse system, you can manage your profile, view lease details, pay rent, or submit repair requests from the navigation sidebar. If you need urgent human administration help, please use the 'Contact' page."
  
  if (textLower.includes('hello') || textLower.includes('hi') || textLower.includes('hey')) {
    replyText = "Hello! I am your RentHouse Virtual Property Assistant. How can I help you with your flat, billing, or lease agreements today?"
  } else if (textLower.includes('rent') || textLower.includes('pay') || textLower.includes('bill') || textLower.includes('invoice')) {
    replyText = "You can view and settle your monthly rental invoice in the 'Pay Rent' tab. We support instant secure checkout using bKash, Nagad, and local cards. Let me know if you experience payment gateway issues!"
  } else if (textLower.includes('repair') || textLower.includes('maintenance') || textLower.includes('leak') || textLower.includes('broken')) {
    replyText = "For quick plumbing, electrical, or structural repairs, please navigate to the 'Maintenance' tab in the sidebar and click 'Submit Request'. A technician (like Mintu or Rahman) will be dispatched to your flat."
  } else if (textLower.includes('complaint') || textLower.includes('noise') || textLower.includes('park') || textLower.includes('neighbor')) {
    replyText = "If you have issues such as noise disturbances, parking obstruction, or community violations, file a ticket in the 'Complaints' tab. Our admin will check it and post a response quickly."
  } else if (textLower.includes('lease') || textLower.includes('contract') || textLower.includes('deposit')) {
    replyText = "Your lease contract, security deposit logs, and expiry dates are stored in the 'Lease Details' tab. If you wish to renew, please contact the building manager directly."
  } else if (textLower.includes('visitor') || textLower.includes('guest') || textLower.includes('pass') || textLower.includes('qr')) {
    replyText = "You can pre-register your family members, delivery personnel, or other guests in the 'Visitor Passes' tab. Generating a pass creates a unique QR card that security can scan at the gate."
  }
  
  isTyping.value = false
  messages.value.push({
    sender: 'AI',
    text: replyText,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })
  
  scrollToBottom()
}

const scrollToBottom = () => {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })
}
</script>

<template>
  <div class="tenant-ai-chat animate-fade-in text-start">
    <!-- Header -->
    <div class="mb-4">
      <h3 class="fw-bold text-dark mb-1">AI Virtual Property Assistant</h3>
      <p class="text-muted small mb-0">Ask queries about your lease contract, payments, repair requests, or visitor passes.</p>
    </div>

    <!-- Chat Console Layout -->
    <div class="row justify-content-center">
      <div class="col-12 col-lg-10 col-xl-9">
        <div class="card border-0 shadow-sm rounded-4 overflow-hidden bg-white d-flex flex-column" style="height: 520px;">
          <!-- Card Header -->
          <div class="card-header bg-primary text-white py-3 px-4 d-flex align-items-center gap-3">
            <div class="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
              <i class="bi bi-robot fs-4"></i>
            </div>
            <div>
              <strong class="d-block text-white" style="line-height: 1.2;">RentHouse Assistant</strong>
              <small class="text-white-50" style="font-size: 0.725rem;">Active · Powered by RentAI Heuristic Engine</small>
            </div>
          </div>

          <!-- Messages Container -->
          <div ref="chatContainer" class="card-body p-4 flex-grow-1 overflow-y-auto bg-light-subtle d-flex flex-column gap-3">
            <div v-for="(msg, idx) in messages" :key="idx" 
              :class="['d-flex flex-column max-width-75 rounded-4 p-3 shadow-sm text-start', 
                msg.sender === 'AI' ? 'align-self-start bg-white text-dark border border-light' : 'align-self-end bg-primary text-white']"
              style="max-width: 75%;"
            >
              <p class="mb-1 text-break" style="font-size: 0.9rem; line-height: 1.45;">{{ msg.text }}</p>
              <small :class="['text-uppercase font-monospace text-end d-block', 
                msg.sender === 'AI' ? 'text-muted' : 'text-white-50']" style="font-size: 0.65rem;">
                {{ msg.time }}
              </small>
            </div>

            <!-- Typing indicator -->
            <div v-if="isTyping" class="align-self-start bg-white text-dark rounded-4 p-3 shadow-sm border border-light d-flex align-items-center gap-2">
              <span class="spinner-grow spinner-grow-sm text-primary" role="status"></span>
              <small class="text-muted">AI is thinking...</small>
            </div>
          </div>

          <!-- Input Footer -->
          <div class="card-footer bg-white border-top p-3">
            <form @submit.prevent="handleSendMessage" class="d-flex gap-2">
              <input 
                v-model="userInput" 
                type="text" 
                class="form-control rounded-pill ps-4 border-light-subtle bg-light-subtle" 
                placeholder="Ask me something... (e.g. How do I pay rent?)"
                required
              >
              <button type="submit" class="btn btn-primary rounded-circle d-flex align-items-center justify-content-center p-0" style="width: 46px; height: 46px; min-width: 46px;">
                <i class="bi bi-send-fill fs-5"></i>
              </button>
            </form>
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
.max-width-75 {
  max-width: 75%;
}
.form-control:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.15);
}
</style>
