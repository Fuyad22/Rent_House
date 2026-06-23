<template>
  <div class="about-view py-5 bg-white">
    <!-- Header Hero -->
    <section class="container text-center mb-5 animate-fade-in">
      <span class="badge bg-primary-subtle text-primary border border-primary px-3 py-2 rounded-pill fw-semibold mb-3">
        Project Mission
      </span>
      <h1 class="display-5 fw-extrabold text-dark mb-3">Simplifying Accommodation for Students</h1>
      <p class="text-muted lead mx-auto" style="max-width: 720px;">
        RentHouse was conceived as a university project at the Software Engineering Department to resolve the massive housing search bottlenecks and contract irregularities faced by students in Dhaka.
      </p>
    </section>

    <!-- Core Vision and Values -->
    <section class="py-5 bg-light border-bottom border-top">
      <div class="container text-center">
        <h3 class="fw-bold mb-5 text-dark">Our Pillars of Excellence</h3>
        <div class="row g-4 text-start">
          <div class="col-12 col-md-4">
            <div class="card border-0 shadow-sm p-4 rounded-4 h-100">
              <div class="bg-primary text-white rounded-circle p-2.5 mb-3 d-inline-flex align-items-center justify-content-center" style="width: 44px; height: 44px;">
                <i class="bi bi-shield-lock-fill fs-5"></i>
              </div>
              <h5 class="fw-bold mb-2">Secure Leases</h5>
              <p class="text-muted small mb-0">
                All flat agreements utilize vetted legal templates, protecting young students from arbitrary rent hikes and security deposit losses.
              </p>
            </div>
          </div>
          <div class="col-12 col-md-4">
            <div class="card border-0 shadow-sm p-4 rounded-4 h-100">
              <div class="bg-success text-white rounded-circle p-2.5 mb-3 d-inline-flex align-items-center justify-content-center" style="width: 44px; height: 44px;">
                <i class="bi bi-cash-stack fs-5"></i>
              </div>
              <h5 class="fw-bold mb-2">Automated Billing</h5>
              <p class="text-muted small mb-0">
                Direct integration with local mobile wallets (bKash/Nagad) minimizes cash handling, generating instant receipts and ledger entries.
              </p>
            </div>
          </div>
          <div class="col-12 col-md-4">
            <div class="card border-0 shadow-sm p-4 rounded-4 h-100">
              <div class="bg-danger text-white rounded-circle p-2.5 mb-3 d-inline-flex align-items-center justify-content-center" style="width: 44px; height: 44px;">
                <i class="bi bi-patch-question-fill fs-5"></i>
              </div>
              <h5 class="fw-bold mb-2">Accountable Fixes</h5>
              <p class="text-muted small mb-0">
                Maintenance tickets track work schedules from start to finish, ending the habit of landlords dragging out repair works indefinitely.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Project Development Timeline -->
    <section class="container py-5">
      <h3 class="fw-bold text-center mb-5 text-dark">Development Milestones</h3>
      <div class="row justify-content-center">
        <div class="col-12 col-lg-8">
          <div class="timeline position-relative">
            <div class="timeline-item d-flex gap-4 mb-4">
              <div class="timeline-badge bg-primary text-white rounded-circle p-2 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 38px; height: 38px;">
                <i class="bi bi-search"></i>
              </div>
              <div>
                <h6 class="fw-bold mb-1">Phase 1: Field Research & Wireframes</h6>
                <small class="text-muted d-block mb-2">January - February 2026</small>
                <p class="text-muted small mb-0">
                  Interviewed 50+ university students in Dhanmondi, Nilkhet, and Banani to understand core tenant pain points and define the scope of the system.
                </p>
              </div>
            </div>

            <div class="timeline-item d-flex gap-4 mb-4">
              <div class="timeline-badge bg-primary text-white rounded-circle p-2 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 38px; height: 38px;">
                <i class="bi bi-file-earmark-code"></i>
              </div>
              <div>
                <h6 class="fw-bold mb-1">Phase 2: UI Engineering (Vue & Bootstrap)</h6>
                <small class="text-muted d-block mb-2">March - May 2026</small>
                <p class="text-muted small mb-0">
                  Developed high-fidelity interfaces. Styled custom layouts, implemented sidebar collapse commands, and integrated mock state stores for portals.
                </p>
              </div>
            </div>

            <div class="timeline-item d-flex gap-4 mb-0">
              <div class="timeline-badge bg-success text-white rounded-circle p-2 d-flex align-items-center justify-content-center flex-shrink-0" style="width: 38px; height: 38px;">
                <i class="bi bi-rocket-takeoff"></i>
              </div>
              <div>
                <h6 class="fw-bold mb-1">Phase 3: Deployment & Project Review</h6>
                <small class="text-muted d-block mb-2">June 2026</small>
                <p class="text-muted small mb-0">
                  Finalized routing logic, automated dashboard reporting structures, and deployed the mockup for project evaluation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mock Team Section -->
    <section class="py-5 bg-light border-top">
      <div class="container text-center">
        <h3 class="fw-bold mb-5 text-dark">Our Engineering Team</h3>
        <div class="row g-4 justify-content-center">
          <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="card border-0 shadow-sm p-3 rounded-4">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" alt="Sarah" class="rounded-circle mx-auto mb-3 shadow-sm border border-2 border-white" style="width: 90px; height: 90px; object-fit: cover;">
              <h6 class="fw-bold mb-1">Farida Sultana</h6>
              <p class="text-muted small mb-2">Lead UI Developer</p>
              <div class="d-flex justify-content-center gap-2">
                <a href="#" class="text-secondary"><i class="bi bi-github"></i></a>
                <a href="#" class="text-secondary"><i class="bi bi-linkedin"></i></a>
              </div>
            </div>
          </div>

          <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="card border-0 shadow-sm p-3 rounded-4">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" alt="Kamil" class="rounded-circle mx-auto mb-3 shadow-sm border border-2 border-white" style="width: 90px; height: 90px; object-fit: cover;">
              <h6 class="fw-bold mb-1">Kamil Ahmed</h6>
              <p class="text-muted small mb-2">Systems Architect</p>
              <div class="d-flex justify-content-center gap-2">
                <a href="#" class="text-secondary"><i class="bi bi-github"></i></a>
                <a href="#" class="text-secondary"><i class="bi bi-linkedin"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.fw-extrabold {
  font-weight: 800;
}
.timeline::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 19px;
  bottom: 0;
  width: 2px;
  background-color: var(--border-color);
}
.timeline-item {
  position: relative;
  z-index: 2;
}
.p-2\.5 {
  padding: 0.625rem;
}
</style>
