import { defineStore } from 'pinia'
import { useRentStore } from './rentStore'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('auth_user')) || null,
    role: localStorage.getItem('auth_role') || null,
    isAuthenticated: !!localStorage.getItem('auth_user')
  }),
  
  getters: {
    currentUser: (state) => state.user,
    userRole: (state) => state.role,
    isAdmin: (state) => state.role === 'admin',
    isTenant: (state) => state.role === 'tenant'
  },
  
  actions: {
    login(email, password) {
      const rentStore = useRentStore()
      // Mock Authentication
      if (email === 'admin@renthouse.com' && password === 'admin123') {
        this.user = {
          id: 'admin-1',
          name: 'Super Admin',
          email: 'admin@renthouse.com',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          phone: '+880 1711-223344'
        }
        this.role = 'admin'
        this.isAuthenticated = true
        this.saveToStorage()
        rentStore.logActivity('Admin logged in successfully', 'Super Admin')
        return { success: true, role: 'admin' }
      } else if (email === 'tenant@renthouse.com' && password === 'tenant123') {
        this.user = {
          id: 'tenant-101',
          name: 'Ahmed Rafiq',
          email: 'tenant@renthouse.com',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
          phone: '+880 1911-556677',
          flatNo: 'Flat A-1',
          propertyName: 'Surma Valley Tower',
          propertyId: 'prop-1',
          unitId: 'unit-101'
        }
        this.role = 'tenant'
        this.isAuthenticated = true
        this.saveToStorage()
        rentStore.logActivity('Tenant logged in successfully', 'Ahmed Rafiq')
        return { success: true, role: 'tenant' }
      }
      
      // Fallback for dynamically registered tenants
      const localTenants = JSON.parse(localStorage.getItem('rent_tenants') || '[]')
      const matchingTenant = localTenants.find(t => t.email.toLowerCase() === email.toLowerCase())
      
      if (matchingTenant && password === 'tenant123') {
        this.user = {
          id: matchingTenant.id,
          name: matchingTenant.name,
          email: matchingTenant.email,
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
          phone: matchingTenant.phone,
          flatNo: matchingTenant.unitName,
          propertyName: matchingTenant.propertyName,
          propertyId: matchingTenant.propertyId,
          unitId: matchingTenant.unitId
        }
        this.role = 'tenant'
        this.isAuthenticated = true
        this.saveToStorage()
        rentStore.logActivity('Tenant logged in successfully', matchingTenant.name)
        return { success: true, role: 'tenant' }
      }
      
      return { success: false, message: 'Invalid email or password' }
    },
    
    logout() {
      const rentStore = useRentStore()
      if (this.user) {
        rentStore.logActivity('User logged out', this.user.name)
      }
      this.user = null
      this.role = null
      this.isAuthenticated = false
      localStorage.removeItem('auth_user')
      localStorage.removeItem('auth_role')
    },
    
    saveToStorage() {
      localStorage.setItem('auth_user', JSON.stringify(this.user))
      localStorage.setItem('auth_role', this.role)
    },

    updateProfile(updatedData) {
      if (this.user) {
        this.user = { ...this.user, ...updatedData }
        this.saveToStorage()
      }
    }
  }
})
