<template>
  <div class="auth-canvas d-flex align-items-center justify-content-center">
    <div class="auth-overlay"></div>
    <div class="container z-3 py-5">
      <div class="row justify-content-center">
        <div class="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
          <div class="text-center mb-4">
            <h2 class="text-white fw-bold tracking-tight">
              <i class="bi bi-house-heart-fill text-primary-light me-2 animate-bounce"></i>
              Rent<span class="text-primary-light">House</span>
            </h2>
            <p class="text-light opacity-75 small">Smart University Property Management Portal</p>
          </div>
          <div class="card glass-card shadow-lg p-4 animate-fade-in">
            <router-view />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-canvas {
  min-height: 100vh;
  width: 100vw;
  background: radial-gradient(circle at 10% 20%, #0f172a 0%, #1e293b 100%);
  position: relative;
  overflow: hidden;
}

.auth-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 80% 20%, rgba(13, 110, 253, 0.15) 0%, transparent 50%);
  z-index: 1;
}

.text-primary-light {
  color: #60a5fa;
}

.z-3 {
  z-index: 3;
}

.tracking-tight {
  letter-spacing: -0.025em;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.animate-bounce {
  display: inline-block;
  animation: bounce 2s infinite ease-in-out;
}
</style>
