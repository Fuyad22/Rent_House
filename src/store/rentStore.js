import { defineStore } from 'pinia'

// Helper to seed initial data
const initialProperties = [
  {
    id: 'prop-1',
    name: 'Surma Valley Tower',
    location: 'Zindabazar, Sylhet',
    type: 'Apartment Complex',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
    description: 'Premium flat complex located in Zindabazar. High security, power backup, and modern amenities.',
    rent: 15000,
    unitsCount: 6,
    availableUnits: 4,
    amenities: ['WiFi', 'Lift', 'Generator', '24/7 Security', 'Parking']
  },
  {
    id: 'prop-2',
    name: 'Amberkhana Heights',
    location: 'Amberkhana, Sylhet',
    type: 'Luxury Tower',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80',
    description: 'Ultra-modern apartments in Amberkhana. Built-in central air conditioning, gymnasium, and rooftop pool access.',
    rent: 35000,
    unitsCount: 4,
    availableUnits: 2,
    amenities: ['WiFi', 'Lift', 'Generator', '24/7 Security', 'Gym', 'Swimming Pool', 'Parking']
  },
  {
    id: 'prop-3',
    name: 'Uposhohar Garden Villa',
    location: 'Shahjalal Uposhohar, Sylhet',
    type: 'Family Flats',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    description: 'Family-friendly residential complex near Uposhohar Lake. Quiet neighborhood with excellent schools nearby.',
    rent: 22000,
    unitsCount: 8,
    availableUnits: 5,
    amenities: ['Lift', 'Generator', '24/7 Security', 'Playground', 'Parking']
  },
  {
    id: 'prop-4',
    name: 'Kumarpara Regency',
    location: 'Kumarpara, Sylhet',
    type: 'Duplex Villa',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80',
    description: 'Spacious duplex villas in Kumarpara with green lawns, private garage, and serene balconies.',
    rent: 45000,
    unitsCount: 2,
    availableUnits: 1,
    amenities: ['WiFi', 'Generator', '24/7 Security', 'Private Lawn', 'Garage']
  },
  {
    id: 'prop-5',
    name: 'Shibgonj Deluxe Suites',
    location: 'Shibgonj, Sylhet',
    type: 'Studio Apartments',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
    description: 'Furnished studio spaces ideal for professionals and students. Central Shibgonj location.',
    rent: 12000,
    unitsCount: 12,
    availableUnits: 8,
    amenities: ['WiFi', 'Generator', '24/7 Security', 'Laundry Service']
  },
  {
    id: 'prop-6',
    name: 'Lily Meadows Estate',
    location: 'Lamabazar, Sylhet',
    type: 'Suburban Villa',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    description: 'Peaceful garden estate in Lamabazar. Ideal for families looking for high security and quiet.',
    rent: 18000,
    unitsCount: 3,
    availableUnits: 2,
    amenities: ['WiFi', '24/7 Security', 'Garden', 'Power Backup']
  }
]

const initialUnits = [
  { id: 'unit-101', propertyId: 'prop-1', name: 'Flat A-1', rent: 15000, status: 'Occupied', tenantId: 'tenant-101' },
  { id: 'unit-102', propertyId: 'prop-1', name: 'Flat A-2', rent: 15000, status: 'Vacant', tenantId: null },
  { id: 'unit-103', propertyId: 'prop-1', name: 'Flat B-1', rent: 16000, status: 'Occupied', tenantId: 'tenant-102' },
  { id: 'unit-104', propertyId: 'prop-1', name: 'Flat B-2', rent: 16000, status: 'Vacant', tenantId: null },
  { id: 'unit-201', propertyId: 'prop-2', name: 'Penthouse A', rent: 35000, status: 'Occupied', tenantId: 'tenant-103' },
  { id: 'unit-202', propertyId: 'prop-2', name: 'Suite 201', rent: 30000, status: 'Vacant', tenantId: null },
  { id: 'unit-301', propertyId: 'prop-3', name: 'Flat 4A', rent: 22000, status: 'Occupied', tenantId: 'tenant-104' },
  { id: 'unit-302', propertyId: 'prop-3', name: 'Flat 4B', rent: 22000, status: 'Vacant', tenantId: null }
]

const initialTenants = [
  { id: 'tenant-101', name: 'Ahmed Rafiq', email: 'tenant@renthouse.com', phone: '+880 1911-556677', unitId: 'unit-101', unitName: 'Flat A-1', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', status: 'Active' },
  { id: 'tenant-102', name: 'Fahim Anjum', email: 'fahim@renthouse.com', phone: '+880 1511-998877', unitId: 'unit-103', unitName: 'Flat B-1', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', status: 'Active' },
  { id: 'tenant-103', name: 'Dr. Nabila Zaman', email: 'nabila@gmail.com', phone: '+880 1711-882233', unitId: 'unit-201', unitName: 'Penthouse A', propertyId: 'prop-2', propertyName: 'Amberkhana Heights', status: 'Active' },
  { id: 'tenant-104', name: 'Tariqul Islam', email: 'tariq@yahoo.com', phone: '+880 1812-334455', unitId: 'unit-301', unitName: 'Flat 4A', propertyId: 'prop-3', propertyName: 'Uposhohar Garden Villa', status: 'Active' }
]

const initialLeases = [
  { id: 'lease-101', tenantId: 'tenant-101', tenantName: 'Ahmed Rafiq', unitId: 'unit-101', unitName: 'Flat A-1', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', startDate: '2025-01-01', endDate: '2026-12-31', rentAmount: 15000, deposit: 30000, status: 'Active' },
  { id: 'lease-102', tenantId: 'tenant-102', tenantName: 'Fahim Anjum', unitId: 'unit-103', unitName: 'Flat B-1', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', startDate: '2025-03-01', endDate: '2026-03-01', rentAmount: 16000, deposit: 32000, status: 'Active' },
  { id: 'lease-103', tenantId: 'tenant-103', tenantName: 'Dr. Nabila Zaman', unitId: 'unit-201', unitName: 'Penthouse A', propertyId: 'prop-2', propertyName: 'Amberkhana Heights', startDate: '2024-06-01', endDate: '2026-06-01', rentAmount: 35000, deposit: 70000, status: 'Active' }
]

const initialPayments = [
  { id: 'pay-1', tenantId: 'tenant-101', tenantName: 'Ahmed Rafiq', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', unitId: 'unit-101', unitName: 'Flat A-1', amount: 15000, month: 'May 2026', dueDate: '2026-05-10', paymentDate: '2026-05-08', method: 'bKash', status: 'Paid' },
  { id: 'pay-2', tenantId: 'tenant-101', tenantName: 'Ahmed Rafiq', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', unitId: 'unit-101', unitName: 'Flat A-1', amount: 15000, month: 'June 2026', dueDate: '2026-06-10', paymentDate: null, method: null, status: 'Due' },
  { id: 'pay-3', tenantId: 'tenant-102', tenantName: 'Fahim Anjum', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', unitId: 'unit-103', unitName: 'Flat B-1', amount: 16000, month: 'June 2026', dueDate: '2026-06-10', paymentDate: '2026-06-09', method: 'Nagad', status: 'Paid' },
  { id: 'pay-4', tenantId: 'tenant-103', tenantName: 'Dr. Nabila Zaman', propertyId: 'prop-2', propertyName: 'Amberkhana Heights', unitId: 'unit-201', unitName: 'Penthouse A', amount: 35000, month: 'June 2026', dueDate: '2026-06-05', paymentDate: '2026-06-04', method: 'Card', status: 'Paid' },
  { id: 'pay-5', tenantId: 'tenant-104', tenantName: 'Tariqul Islam', propertyId: 'prop-3', propertyName: 'Uposhohar Garden Villa', unitId: 'unit-301', unitName: 'Flat 4A', amount: 22000, month: 'June 2026', dueDate: '2026-06-10', paymentDate: null, method: null, status: 'Due' }
]

const initialMaintenance = [
  { id: 'maint-1', tenantId: 'tenant-101', tenantName: 'Ahmed Rafiq', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', unitId: 'unit-101', unitName: 'Flat A-1', title: 'Kitchen Sink Leakage', description: 'The U-bend below the kitchen sink has a fine crack and water drips when washing dishes.', priority: 'Medium', status: 'In Progress', dateSubmitted: '2026-06-12', assignedStaff: 'Rahman Ali' },
  { id: 'maint-2', tenantId: 'tenant-101', tenantName: 'Ahmed Rafiq', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', unitId: 'unit-101', unitName: 'Flat A-1', title: 'Corridor Light Bulb', description: 'Entrance corridor bulb is dead and needs replacing.', priority: 'Low', status: 'Resolved', dateSubmitted: '2026-06-01', assignedStaff: 'Mintu Miah' },
  { id: 'maint-3', tenantId: 'tenant-103', tenantName: 'Dr. Nabila Zaman', propertyId: 'prop-2', propertyName: 'Amberkhana Heights', unitId: 'unit-201', unitName: 'Penthouse A', title: 'AC Cooling Issue', description: 'Living room split AC is running but compressor is not kicking in regularly. Fan works fine.', priority: 'High', status: 'Pending', dateSubmitted: '2026-06-19', assignedStaff: 'Unassigned' }
]

const initialComplaints = [
  { id: 'comp-1', tenantId: 'tenant-101', tenantName: 'Ahmed Rafiq', title: 'Roof water pump vibration', description: 'The roof water pump runs at 1 AM and the building structure vibrates, causing sleep disturbance.', status: 'Replied', dateSubmitted: '2026-06-15', reply: 'We have noticed the mounting rubber sheets have worn out. A repair team will install high-density dampening pads this Monday.' },
  { id: 'comp-2', tenantId: 'tenant-102', tenantName: 'Fahim Anjum', title: 'Parking Spot blockage', description: 'Unit A-2 guests keep parking in front of my allocated spot, blocking my sedan.', status: 'Pending', dateSubmitted: '2026-06-18', reply: '' }
]

const initialNotifications = [
  { id: 'notif-1', title: 'Municipal Water Main Cleaning', content: 'Dhaka WASA will carry out maintenance this Sunday (June 22). Water flow will be shut from 9:00 AM to 1:00 PM. Please conserve water.', date: '2026-06-19', target: 'All', read: false },
  { id: 'notif-2', title: 'Fire Extinguisher Inspection', content: 'Our annual safety inspection will be conducted on June 25th between 10:00 AM and 4:00 PM. Staff will inspect building staircases and entrance units.', date: '2026-06-17', target: 'All', read: true }
]

const initialStaff = [
  { id: 'staff-1', name: 'Mintu Miah', phone: '+880 1811-223344', role: 'Technician', status: 'Active', attendance: 'Present', salary: 15000, tasksCount: 1, salaryHistory: [{ month: 'May 2026', date: '2026-05-02', amount: 15000 }] },
  { id: 'staff-2', name: 'Rahman Ali', phone: '+880 1722-334455', role: 'Plumber', status: 'Active', attendance: 'Present', salary: 14000, tasksCount: 2, salaryHistory: [{ month: 'May 2026', date: '2026-05-02', amount: 14000 }] },
  { id: 'staff-3', name: 'Kabir Hossain', phone: '+880 1633-445566', role: 'Security Guard', status: 'Active', attendance: 'Present', salary: 12000, tasksCount: 0, salaryHistory: [{ month: 'May 2026', date: '2026-05-02', amount: 12000 }] },
  { id: 'staff-4', name: 'Jesmin Ara', phone: '+880 1544-556677', role: 'Cleaner', status: 'Active', attendance: 'Absent', salary: 9000, tasksCount: 0, salaryHistory: [{ month: 'May 2026', date: '2026-05-02', amount: 9000 }] }
]

const initialVisitors = [
  { id: 'visit-1', name: 'Mohammad Faruk', phone: '+880 1912-887766', purpose: 'Family Visit', unitId: 'unit-101', unitName: 'Flat A-1', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', tenantId: 'tenant-101', tenantName: 'Ahmed Rafiq', checkIn: '2026-06-22 10:15 AM', checkOut: '2026-06-22 02:30 PM', passId: 'VP-8827', status: 'Checked Out' },
  { id: 'visit-2', name: 'Sajid Islam', phone: '+880 1522-336699', purpose: 'Home Delivery', unitId: 'unit-101', unitName: 'Flat A-1', propertyId: 'prop-1', propertyName: 'Surma Valley Tower', tenantId: 'tenant-101', tenantName: 'Ahmed Rafiq', checkIn: '2026-06-22 08:20 PM', checkOut: null, passId: 'VP-9104', status: 'Checked In' }
]

const initialActivityLogs = [
  { id: 'log-1', action: 'User login success', details: 'Admin logged into system portal.', user: 'Super Admin', date: '2026-06-22 01:10 PM' },
  { id: 'log-2', action: 'Unit updated', details: 'Status for Green Valley Flat A-1 changed to Occupied.', user: 'Super Admin', date: '2026-06-22 01:15 PM' },
  { id: 'log-3', action: 'Rent generated', details: 'Auto-billed Ahmed Rafiq (Flat A-1) for June 2026.', user: 'System', date: '2026-06-22 01:20 PM' }
]

export const useRentStore = defineStore('rent', {
  state: () => ({
    properties: JSON.parse(localStorage.getItem('rent_properties')) || initialProperties,
    units: JSON.parse(localStorage.getItem('rent_units')) || initialUnits,
    tenants: JSON.parse(localStorage.getItem('rent_tenants')) || initialTenants,
    leases: JSON.parse(localStorage.getItem('rent_leases')) || initialLeases,
    payments: JSON.parse(localStorage.getItem('rent_payments')) || initialPayments,
    maintenance: JSON.parse(localStorage.getItem('rent_maintenance')) || initialMaintenance,
    complaints: JSON.parse(localStorage.getItem('rent_complaints')) || initialComplaints,
    notifications: JSON.parse(localStorage.getItem('rent_notifications')) || initialNotifications,
    staff: JSON.parse(localStorage.getItem('rent_staff')) || initialStaff,
    visitors: JSON.parse(localStorage.getItem('rent_visitors')) || initialVisitors,
    activityLogs: JSON.parse(localStorage.getItem('rent_activity_logs')) || initialActivityLogs,
    settings: JSON.parse(localStorage.getItem('rent_settings')) || { currency: '৳', lateFee: 500, gracePeriodDays: 5 }
  }),
  
  getters: {
    getPropertyById: (state) => (id) => state.properties.find(p => p.id === id),
    getUnitById: (state) => (id) => state.units.find(u => u.id === id),
    getTenantById: (state) => (id) => state.tenants.find(t => t.id === id),
    getLeaseByTenantId: (state) => (tenantId) => state.leases.find(l => l.tenantId === tenantId),
    getPaymentsByTenantId: (state) => (tenantId) => state.payments.filter(p => p.tenantId === tenantId),
    getMaintenanceByTenantId: (state) => (tenantId) => state.maintenance.filter(m => m.tenantId === tenantId),
    getComplaintsByTenantId: (state) => (tenantId) => state.complaints.filter(c => c.tenantId === tenantId),
    getNotificationsForTenant: (state) => (tenantId) => state.notifications.filter(n => n.target === 'All' || n.target === tenantId)
  },
  
  actions: {
    saveToStorage() {
      localStorage.setItem('rent_properties', JSON.stringify(this.properties))
      localStorage.setItem('rent_units', JSON.stringify(this.units))
      localStorage.setItem('rent_tenants', JSON.stringify(this.tenants))
      localStorage.setItem('rent_leases', JSON.stringify(this.leases))
      localStorage.setItem('rent_payments', JSON.stringify(this.payments))
      localStorage.setItem('rent_maintenance', JSON.stringify(this.maintenance))
      localStorage.setItem('rent_complaints', JSON.stringify(this.complaints))
      localStorage.setItem('rent_notifications', JSON.stringify(this.notifications))
      localStorage.setItem('rent_staff', JSON.stringify(this.staff))
      localStorage.setItem('rent_visitors', JSON.stringify(this.visitors))
      localStorage.setItem('rent_activity_logs', JSON.stringify(this.activityLogs))
      localStorage.setItem('rent_settings', JSON.stringify(this.settings))
    },
    
    // Properties
    addProperty(property) {
      property.id = 'prop-' + Date.now()
      property.availableUnits = property.unitsCount
      this.properties.push(property)
      this.saveToStorage()
      return property.id
    },
    
    editProperty(updatedProperty) {
      const idx = this.properties.findIndex(p => p.id === updatedProperty.id)
      if (idx !== -1) {
        this.properties[idx] = { ...this.properties[idx], ...updatedProperty }
        this.saveToStorage()
      }
    },
    
    deleteProperty(id) {
      this.properties = this.properties.filter(p => p.id !== id)
      // Cascading logic (ideal for a good university project)
      this.units = this.units.filter(u => u.propertyId !== id)
      this.saveToStorage()
    },
    
    // Units
    addUnit(unit) {
      unit.id = 'unit-' + Date.now()
      unit.status = 'Vacant'
      unit.tenantId = null
      this.units.push(unit)
      
      // Update property counts
      const prop = this.properties.find(p => p.id === unit.propertyId)
      if (prop) {
        prop.unitsCount++
        prop.availableUnits++
      }
      
      this.saveToStorage()
    },

    updateUnitStatus(unitId, status, tenantId = null) {
      const unit = this.units.find(u => u.id === unitId)
      if (unit) {
        unit.status = status
        unit.tenantId = tenantId
        
        // Recalculate property availability
        const prop = this.properties.find(p => p.id === unit.propertyId)
        if (prop) {
          const occupiedCount = this.units.filter(u => u.propertyId === prop.id && u.status === 'Occupied').length
          prop.availableUnits = Math.max(0, prop.unitsCount - occupiedCount)
        }
        
        this.saveToStorage()
      }
    },
    
    // Tenants & Leases
    addTenant(tenant, leaseDetails) {
      const tenantId = 'tenant-' + Date.now()
      const newTenant = {
        ...tenant,
        id: tenantId,
        status: 'Active'
      }
      
      this.tenants.push(newTenant)
      
      // Assign tenant to unit
      this.updateUnitStatus(tenant.unitId, 'Occupied', tenantId)
      
      // Add Lease Agreement
      const leaseId = 'lease-' + Date.now()
      const newLease = {
        id: leaseId,
        tenantId,
        tenantName: tenant.name,
        unitId: tenant.unitId,
        unitName: tenant.unitName,
        propertyId: tenant.propertyId,
        propertyName: tenant.propertyName,
        startDate: leaseDetails.startDate,
        endDate: leaseDetails.endDate,
        rentAmount: leaseDetails.rentAmount,
        deposit: leaseDetails.deposit,
        status: 'Active'
      }
      this.leases.push(newLease)
      
      // Generate initial rent due for current month
      this.payments.push({
        id: 'pay-' + Date.now(),
        tenantId,
        tenantName: tenant.name,
        propertyId: tenant.propertyId,
        propertyName: tenant.propertyName,
        unitId: tenant.unitId,
        unitName: tenant.unitName,
        amount: leaseDetails.rentAmount,
        month: 'June 2026',
        dueDate: '2026-06-10',
        paymentDate: null,
        method: null,
        status: 'Due'
      })
      
      this.saveToStorage()
      return tenantId
    },
    
    editTenant(updatedTenant) {
      const idx = this.tenants.findIndex(t => t.id === updatedTenant.id)
      if (idx !== -1) {
        this.tenants[idx] = { ...this.tenants[idx], ...updatedTenant }
        this.saveToStorage()
      }
    },
    
    terminateLease(leaseId) {
      const lease = this.leases.find(l => l.id === leaseId)
      if (lease) {
        lease.status = 'Terminated'
        this.updateUnitStatus(lease.unitId, 'Vacant', null)
        
        const tenant = this.tenants.find(t => t.id === lease.tenantId)
        if (tenant) {
          tenant.status = 'Inactive'
        }
        this.saveToStorage()
      }
    },
    
    // Payments
    recordPayment(paymentId, method, amountPaid = null, lateFee = 0) {
      const pay = this.payments.find(p => p.id === paymentId)
      if (pay) {
        const totalDue = pay.amount + lateFee
        const finalPaid = amountPaid !== null ? Number(amountPaid) : totalDue
        
        if (finalPaid < totalDue) {
          const oldAmount = pay.amount
          pay.status = 'Paid'
          pay.paymentDate = new Date().toISOString().split('T')[0]
          pay.method = method
          pay.amount = finalPaid
          pay.isPartial = true
          pay.originalAmount = oldAmount
          
          const remainder = totalDue - finalPaid
          const newPayId = 'pay-' + Date.now()
          this.payments.push({
            id: newPayId,
            tenantId: pay.tenantId,
            tenantName: pay.tenantName,
            propertyId: pay.propertyId,
            propertyName: pay.propertyName,
            unitId: pay.unitId,
            unitName: pay.unitName,
            amount: remainder,
            month: pay.month + ' (Remainder)',
            dueDate: pay.dueDate,
            paymentDate: null,
            method: null,
            status: 'Due'
          })
          
          this.logActivity(`Received partial payment of ৳${finalPaid} from ${pay.tenantName} for ${pay.month}. Remainder: ৳${remainder}`, pay.tenantName)
        } else {
          pay.status = 'Paid'
          pay.paymentDate = new Date().toISOString().split('T')[0]
          pay.method = method
          if (lateFee > 0) {
            pay.amount += lateFee
            pay.hadLateFee = true
            pay.lateFeeAmount = lateFee
          }
          this.logActivity(`Received full payment of ৳${pay.amount} from ${pay.tenantName} for ${pay.month}`, pay.tenantName)
        }
        this.saveToStorage()
      }
    },

    addDueRent(payment) {
      payment.id = 'pay-' + Date.now()
      payment.status = 'Due'
      payment.paymentDate = null
      payment.method = null
      this.payments.push(payment)
      this.saveToStorage()
    },
    
    // Maintenance
    addMaintenanceRequest(maint) {
      maint.id = 'maint-' + Date.now()
      maint.status = 'Pending'
      maint.dateSubmitted = new Date().toISOString().split('T')[0]
      maint.assignedStaff = 'Unassigned'
      this.maintenance.push(maint)
      this.saveToStorage()
    },
    
    updateMaintenanceStatus(id, status, staff = null) {
      const ticket = this.maintenance.find(m => m.id === id)
      if (ticket) {
        ticket.status = status
        if (staff !== null) {
          ticket.assignedStaff = staff
        }
        this.saveToStorage()
      }
    },
    
    // Complaints
    addComplaint(comp) {
      comp.id = 'comp-' + Date.now()
      comp.status = 'Pending'
      comp.dateSubmitted = new Date().toISOString().split('T')[0]
      comp.reply = ''
      this.complaints.push(comp)
      this.saveToStorage()
    },
    
    replyToComplaint(id, replyText) {
      const comp = this.complaints.find(c => c.id === id)
      if (comp) {
        comp.reply = replyText
        comp.status = 'Replied'
        this.saveToStorage()
      }
    },
    
    // Notifications
    addNotification(notif) {
      notif.id = 'notif-' + Date.now()
      notif.date = new Date().toISOString().split('T')[0]
      notif.read = false
      this.notifications.push(notif)
      this.saveToStorage()
    },

    markNotificationRead(id) {
      const notif = this.notifications.find(n => n.id === id)
      if (notif) {
        notif.read = true
        this.saveToStorage()
      }
    },
    
    // Settings
    updateSettings(newSettings) {
      this.settings = { ...this.settings, ...newSettings }
      this.saveToStorage()
    },

    // Staff Actions
    addStaff(staffMember) {
      staffMember.id = 'staff-' + Date.now()
      staffMember.status = 'Active'
      staffMember.attendance = 'Absent'
      staffMember.tasksCount = 0
      staffMember.salaryHistory = []
      this.staff.push(staffMember)
      this.logActivity(`Staff profile created for ${staffMember.name}`, 'Admin')
      this.saveToStorage()
    },
    editStaff(updatedStaff) {
      const idx = this.staff.findIndex(s => s.id === updatedStaff.id)
      if (idx !== -1) {
        this.staff[idx] = { ...this.staff[idx], ...updatedStaff }
        this.logActivity(`Staff profile updated for ${updatedStaff.name}`, 'Admin')
        this.saveToStorage()
      }
    },
    updateStaffAttendance(staffId, status) {
      const member = this.staff.find(s => s.id === staffId)
      if (member) {
        member.attendance = status
        this.logActivity(`Marked attendance for ${member.name} as ${status}`, 'Admin')
        this.saveToStorage()
      }
    },
    payStaffSalary(staffId, payment) {
      const member = this.staff.find(s => s.id === staffId)
      if (member) {
        if (!member.salaryHistory) member.salaryHistory = []
        member.salaryHistory.push({
          month: payment.month,
          date: new Date().toISOString().split('T')[0],
          amount: payment.amount
        })
        this.logActivity(`Disbursed salary of ৳${payment.amount} to ${member.name} for ${payment.month}`, 'Admin')
        this.saveToStorage()
      }
    },
    
    // Visitor Actions
    addVisitor(visitor) {
      visitor.id = 'visit-' + Date.now()
      visitor.checkIn = new Date().toLocaleString()
      visitor.checkOut = null
      visitor.passId = 'VP-' + Math.floor(1000 + Math.random() * 9000)
      visitor.status = 'Checked In'
      this.visitors.push(visitor)
      this.logActivity(`Registered visitor ${visitor.name} for unit ${visitor.unitName}`, visitor.tenantName || 'Tenant')
      this.saveToStorage()
      return visitor.passId
    },
    checkoutVisitor(visitorId) {
      const visitor = this.visitors.find(v => v.id === visitorId)
      if (visitor) {
        visitor.checkOut = new Date().toLocaleString()
        visitor.status = 'Checked Out'
        this.logActivity(`Checked out visitor ${visitor.name} from unit ${visitor.unitName}`, 'Admin')
        this.saveToStorage()
      }
    },
    
    // Activity Log Actions
    logActivity(action, user = 'System') {
      const log = {
        id: 'log-' + Date.now(),
        action,
        user,
        date: new Date().toLocaleString()
      }
      this.activityLogs.unshift(log)
      if (this.activityLogs.length > 100) {
        this.activityLogs = this.activityLogs.slice(0, 100)
      }
      localStorage.setItem('rent_activity_logs', JSON.stringify(this.activityLogs))
    }
  }
})
