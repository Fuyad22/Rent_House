<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useRentStore } from '@/store/rentStore'
import PropertyCard from '@/components/PropertyCard.vue'

const router = useRouter()
const rentStore = useRentStore()

// Local search filters
const searchLocation = ref('')
const searchType = ref('')

const propertyTypes = computed(() => {
  const types = rentStore.properties.map(p => p.type)
  return [...new Set(types)]
})

// Get top 3 properties as featured
const featuredProperties = computed(() => {
  return rentStore.properties.slice(0, 3)
})

const handleSearch = () => {
  router.push({
    name: 'properties',
    query: {
      location: searchLocation.value,
      type: searchType.value
    }
  })
}
</script>

<template>
  <div class="home-view">
    <!-- Hero Banner Section -->
    <section class="hero-section text-center text-lg-start">
      <div class="container position-relative">
        <div class="row align-items-center g-5">
          <div class="col-12 col-lg-6 animate-fade-in">
            <span class="badge bg-primary-subtle text-primary border-primary border px-3 py-2 rounded-pill fw-semibold mb-3">
              🏠 Best Student & Family Housing Platform
            </span>
            <h1 class="display-4 fw-extrabold text-dark lh-sm mb-3">
              Find Your Perfect Home in <span class="text-primary">Dhaka</span>
            </h1>
            <p class="lead text-muted mb-4">
              Explore premium, verified student flat shares, apartments, and villas. Modern living spaces managed by professionals to give you a stress-free university life.
            </p>
            <div class="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
              <router-link :to="{ name: 'properties' }" class="btn btn-primary btn-lg rounded-pill px-4 fw-semibold btn-glow-primary">
                Browse Properties
              </router-link>
              <router-link :to="{ name: 'about' }" class="btn btn-outline-secondary btn-lg rounded-pill px-4 fw-semibold">
                Learn More
              </router-link>
            </div>
          </div>
          <div class="col-12 col-lg-6 text-center animate-fade-in">
            <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80" alt="House Mockup" class="img-fluid rounded-4 shadow-lg border border-3 border-white">
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Hero Search Filter Card -->
    <section class="container position-relative mb-5" style="z-index: 10;">
      <div class="row justify-content-center">
        <div class="col-12 col-lg-10">
          <div class="card hero-search-card shadow-lg border-0 rounded-4 p-4 bg-white">
            <form @submit.prevent="handleSearch" class="row g-3 align-items-center">
              <!-- Location Filter -->
              <div class="col-12 col-md-5 text-start">
                <label class="form-label fw-bold text-dark mb-1">
                  <i class="bi bi-geo-alt-fill text-danger me-1"></i> Location
                </label>
                <input 
                  v-model="searchLocation"
                  type="text" 
                  class="form-control border-light-subtle rounded-pill py-2.5 ps-3" 
                  placeholder="e.g. Dhanmondi, Gulshan..."
                >
              </div>

              <!-- Property Type Filter -->
              <div class="col-12 col-md-4 text-start">
                <label class="form-label fw-bold text-dark mb-1">
                  <i class="bi bi-building me-1 text-primary"></i> Property Type
                </label>
                <select v-model="searchType" class="form-select border-light-subtle rounded-pill py-2.5">
                  <option value="">Any Type</option>
                  <option v-for="type in propertyTypes" :key="type" :value="type">{{ type }}</option>
                </select>
              </div>

              <!-- Search Button -->
              <div class="col-12 col-md-3 mt-4 text-center">
                <button type="submit" class="btn btn-primary w-100 py-2.5 rounded-pill fw-semibold btn-glow-primary">
                  <i class="bi bi-search me-1"></i> Search Homes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Metrics / Statistics Section -->
    <section class="py-5 bg-white border-bottom border-top">
      <div class="container">
        <div class="row g-4 text-center">
          <div class="col-6 col-md-3">
            <div class="p-3">
              <h2 class="fw-extrabold text-primary mb-1">125+</h2>
              <p class="text-muted small mb-0">Total Managed Properties</p>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="p-3">
              <h2 class="fw-extrabold text-success mb-1">98%</h2>
              <p class="text-muted small mb-0">Tenant Satisfaction Rate</p>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="p-3">
              <h2 class="fw-extrabold text-warning mb-1">৳ 4.5M+</h2>
              <p class="text-muted small mb-0">Annual Rent Processed</p>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="p-3">
              <h2 class="fw-extrabold text-info mb-1">24/7</h2>
              <p class="text-muted small mb-0">Maintenance Dispatch</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Properties Grid -->
    <section class="py-5">
      <div class="container text-center text-md-start">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center mb-5 gap-3">
          <div>
            <span class="text-primary fw-bold text-uppercase small tracking-wider">Top Selections</span>
            <h2 class="fw-bold text-dark mt-1 mb-0">Featured Accommodations</h2>
          </div>
          <router-link :to="{ name: 'properties' }" class="btn btn-outline-primary rounded-pill px-4 fw-semibold">
            View All Properties <i class="bi bi-arrow-right ms-1"></i>
          </router-link>
        </div>

        <div class="row g-4">
          <div v-for="property in featuredProperties" :key="property.id" class="col-12 col-md-6 col-lg-4">
            <PropertyCard :property="property" />
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose RentHouse Section -->
    <section class="py-5 bg-light-subtle">
      <div class="container text-center">
        <span class="text-primary fw-bold text-uppercase small tracking-wider">Features</span>
        <h2 class="fw-bold text-dark mt-1 mb-5">Designed to Make Renting Effortless</h2>

        <div class="row g-4 text-start">
          <div class="col-12 col-md-4">
            <div class="card border-0 shadow-sm p-4 rounded-4 h-100 hover-lift">
              <div class="bg-primary-subtle text-primary rounded-3 p-3 mb-4 d-inline-block" style="width: 52px; height: 52px; display: flex; align-items: center; justify-content: center;">
                <i class="bi bi-shield-check fs-3"></i>
              </div>
              <h5 class="fw-bold mb-3 text-dark">Verified Landlords & Flats</h5>
              <p class="text-muted small mb-0">
                Every property listed on our platform is physically inspected and verified to prevent rental scams and ensure safety.
              </p>
            </div>
          </div>

          <div class="col-12 col-md-4">
            <div class="card border-0 shadow-sm p-4 rounded-4 h-100 hover-lift">
              <div class="bg-success-subtle text-success rounded-3 p-3 mb-4 d-inline-block" style="width: 52px; height: 52px; display: flex; align-items: center; justify-content: center;">
                <i class="bi bi-credit-card-2-front fs-3"></i>
              </div>
              <h5 class="fw-bold mb-3 text-dark">Instant Payment Channels</h5>
              <p class="text-muted small mb-0">
                Pay rent instantly from your portal using bKash, Nagad, or bank cards. Receive computerized receipts automatically.
              </p>
            </div>
          </div>

          <div class="col-12 col-md-4">
            <div class="card border-0 shadow-sm p-4 rounded-4 h-100 hover-lift">
              <div class="bg-danger-subtle text-danger rounded-3 p-3 mb-4 d-inline-block" style="width: 52px; height: 52px; display: flex; align-items: center; justify-content: center;">
                <i class="bi bi-wrench-adjustable fs-3"></i>
              </div>
              <h5 class="fw-bold mb-3 text-dark">Quick Maintenance Service</h5>
              <p class="text-muted small mb-0">
                Log plumbing, electrical, or structural issues directly inside the tenant portal and track the dispatch crew status.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="py-5 bg-white border-top">
      <div class="container text-center">
        <span class="text-primary fw-bold text-uppercase small tracking-wider">Testimonials</span>
        <h2 class="fw-bold text-dark mt-1 mb-5">What Our Tenants Say</h2>

        <div class="row g-4 text-start">
          <div class="col-12 col-md-6">
            <div class="card bg-light border-0 p-4 rounded-4 h-100 position-relative">
              <i class="bi bi-quote text-primary opacity-25 position-absolute end-4 top-2 fs-1"></i>
              <p class="text-muted fs-6 mb-4">
                "Finding a flat near DU campus was an absolute nightmare until I found RentHouse. The Flat A-1 in Dhanmondi is clean, and whenever the pipe leaks, the portal sends someone within a day! Incredible UI."
              </p>
              <div class="d-flex align-items-center gap-3">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80" alt="Ahmed" class="rounded-circle shadow-sm" style="width: 48px; height: 48px; object-fit: cover;">
                <div>
                  <h6 class="fw-bold mb-0 text-dark">Ahmed Rafiq</h6>
                  <small class="text-muted">Student, University of Dhaka</small>
                </div>
              </div>
            </div>
          </div>

          <div class="col-12 col-md-6">
            <div class="card bg-light border-0 p-4 rounded-4 h-100 position-relative">
              <i class="bi bi-quote text-primary opacity-25 position-absolute end-4 top-2 fs-1"></i>
              <p class="text-muted fs-6 mb-4">
                "As an admin managing multiple towers in Banani and Gulshan, this tool has made rent tracking so simple. No more manually recording checks—tenants pay on Nagad and my dashboard shows instantly who is due!"
              </p>
              <div class="d-flex align-items-center gap-3">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&q=80" alt="Admin" class="rounded-circle shadow-sm" style="width: 48px; height: 48px; object-fit: cover;">
                <div>
                  <h6 class="fw-bold mb-0 text-dark">Super Admin</h6>
                  <small class="text-muted">Property Developer, Dhaka</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action Banner -->
    <section class="py-5 bg-primary text-white text-center position-relative overflow-hidden">
      <div class="position-absolute w-100 h-100 top-0 start-0 opacity-10 bg-grid-pattern"></div>
      <div class="container py-4 z-3 position-relative">
        <h2 class="fw-extrabold mb-3">Looking for a Reliable Rental Solution?</h2>
        <p class="lead opacity-75 mb-4 mx-auto" style="max-width: 600px;">
          Join thousands of university students and property owners today. Register as a tenant or schedule a demo.
        </p>
        <div class="d-flex justify-content-center gap-3 flex-wrap">
          <router-link :to="{ name: 'register' }" class="btn btn-light btn-lg rounded-pill px-4 fw-bold text-primary">
            Sign Up Now
          </router-link>
          <router-link :to="{ name: 'contact' }" class="btn btn-outline-light btn-lg rounded-pill px-4 fw-bold">
            Contact Agent
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.fw-extrabold {
  font-weight: 800;
}
.hover-lift {
  transition: all 0.2s ease;
}
.hover-lift:hover {
  transform: translateY(-4px);
}
.bg-primary-subtle {
  background-color: rgba(13, 110, 253, 0.1) !important;
}
.bg-success-subtle {
  background-color: rgba(25, 135, 84, 0.1) !important;
}
.bg-danger-subtle {
  background-color: rgba(220, 53, 69, 0.1) !important;
}
.bg-light-subtle {
  background-color: #f8fafc !important;
}
.tracking-wider {
  letter-spacing: 0.05em;
}
.end-4 {
  right: 1.5rem;
}
.top-2 {
  top: 0.5rem;
}
.lh-sm {
  line-height: 1.25;
}
.bg-grid-pattern {
  background-image: radial-gradient(white 1px, transparent 1px);
  background-size: 24px 24px;
}
.z-3 {
  z-index: 3;
}
</style>
