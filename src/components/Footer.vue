<template>
  <footer class="bg-dark text-white py-5 mt-auto border-top border-secondary">
    <div class="container">
      <div class="row g-4">
        <!-- Logo and About -->
        <div class="col-12 col-md-4">
          <h4 class="fw-bold text-primary mb-3">
            <i class="bi bi-house-heart-fill me-2 text-primary"></i>
            Rent<span class="text-white">House</span>
          </h4>
          <p class="text-white small lh-base opacity-75">
            Empowering students and property owners with a smart, automated rental system. Simplifying leases, tracking rent, and organizing maintenance requests seamlessly.
          </p>
          <div class="d-flex gap-3 mt-3">
            <a href="#" class="text-white opacity-75 hover-opacity-100"><i class="bi bi-facebook fs-5"></i></a>
            <a href="#" class="text-white opacity-75 hover-opacity-100"><i class="bi bi-twitter-x fs-5"></i></a>
            <a href="#" class="text-white opacity-75 hover-opacity-100"><i class="bi bi-instagram fs-5"></i></a>
            <a href="#" class="text-white opacity-75 hover-opacity-100"><i class="bi bi-linkedin fs-5"></i></a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="col-6 col-md-2 offset-md-1">
          <h6 class="text-uppercase fw-bold text-white mb-3 small">Explore</h6>
          <ul class="list-unstyled d-flex flex-column gap-2 small">
            <li><router-link :to="{ name: 'home' }" class="text-white text-decoration-none hover-link">Home</router-link></li>
            <li><router-link :to="{ name: 'properties' }" class="text-white text-decoration-none hover-link">Property Catalog</router-link></li>
            <li><router-link :to="{ name: 'about' }" class="text-white text-decoration-none hover-link">About Project</router-link></li>
            <li><router-link :to="{ name: 'contact' }" class="text-white text-decoration-none hover-link">Contact Support</router-link></li>
          </ul>
        </div>

        <!-- Portals -->
        <div class="col-6 col-md-2">
          <h6 class="text-uppercase fw-bold text-white mb-3 small">Users Portal</h6>
          <ul class="list-unstyled d-flex flex-column gap-2 small">
            <li><router-link :to="{ name: 'login' }" class="text-white text-decoration-none hover-link">Log In Portal</router-link></li>
            <li><router-link :to="{ name: 'register' }" class="text-white text-decoration-none hover-link">Tenant Sign Up</router-link></li>
            <li><router-link :to="{ name: 'login' }" class="text-white text-decoration-none hover-link">Admin Dashboard</router-link></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="col-12 col-md-3">
          <h6 class="text-uppercase fw-bold text-white mb-3 small">University Support</h6>
          <ul class="list-unstyled d-flex flex-column gap-2 small text-white opacity-75">
            <li class="d-flex align-items-start gap-2">
              <i class="bi bi-geo-alt text-primary mt-1"></i>
              <span>SWE Dept, University of Dhaka, Dhaka-1000</span>
            </li>
            <li class="d-flex align-items-center gap-2">
              <i class="bi bi-telephone text-primary"></i>
              <span>+880 2-9661900</span>
            </li>
            <li class="d-flex align-items-center gap-2">
              <i class="bi bi-envelope text-primary"></i>
              <span>support@renthouse.edu</span>
            </li>
          </ul>
        </div>
      </div>

      <hr class="my-4 border-secondary opacity-25">

      <div class="row align-items-center">
        <div class="col-12 col-sm-6 text-center text-sm-start">
          <p class="mb-0 text-white small opacity-75">&copy; 2026 RentHouse. Developed for University Web Project.</p>
        </div>
        <div class="col-12 col-sm-6 text-center text-sm-end mt-2 mt-sm-0">
          <ul class="list-inline mb-0 small">
            <li class="list-inline-item"><a href="#" class="text-white text-decoration-none hover-link">Terms</a></li>
            <li class="list-inline-item"><span class="text-white opacity-50 mx-1">&middot;</span></li>
            <li class="list-inline-item"><a href="#" class="text-white text-decoration-none hover-link">Privacy</a></li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.bg-dark {
  background-color: #0f172a !important;
}

.hover-opacity-100 {
  transition: opacity 0.2s ease;
}

.hover-opacity-100:hover {
  opacity: 1 !important;
}

.hover-link {
  color: rgba(255, 255, 255, 0.75) !important;
  transition: color 0.15s ease;
}

.hover-link:hover {
  color: #ffffff !important;
  text-decoration: underline !important;
}
</style>
