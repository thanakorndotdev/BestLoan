<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Header -->
      <div class="text-center mb-10">
        <p class="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-2">Application Tracking</p>
        <h1 class="section-title">Check Your Application Status</h1>
        <p class="text-gray-500 dark:text-gray-400 mt-3">Enter your reference number or email to view your application progress.</p>
      </div>

      <!-- Search Card -->
      <div class="card shadow-lg mb-8">
        <div class="flex gap-3">
          <input v-model="searchQuery" @keyup.enter="searchApp" class="input-field flex-1" placeholder="Enter reference no. (e.g. BL-12345678) or email" />
          <button @click="searchApp" class="btn-primary px-6 py-3 whitespace-nowrap">Track →</button>
        </div>
        <p class="text-xs text-gray-400 dark:text-gray-500 mt-2">
          <span class="inline-flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-gold-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"/></svg> Demo: try</span>
          <span v-for="id in demoIds" :key="id" @click="searchQuery = id; searchApp()" class="text-navy-600 dark:text-gold-400 underline cursor-pointer mx-1 font-mono">{{ id }}</span>
        </p>
      </div>

      <!-- Result Card -->
      <Transition name="slide-up">
        <div v-if="result" class="card shadow-lg">
          <div class="flex items-start justify-between mb-6">
            <div>
              <h2 class="font-display font-bold text-xl text-navy-700 dark:text-white">{{ result.applicant }}</h2>
              <p class="text-gray-400 text-sm font-mono mt-0.5">{{ result.id }}</p>
            </div>
            <span class="status-badge" :class="statusColors[result.currentStatus]">{{ result.currentStatus }}</span>
          </div>

          <!-- Status Timeline -->
          <div class="mb-6">
            <h3 class="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-4">Application Timeline</h3>
            <div class="relative">
              <div class="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
              <div class="space-y-6">
                <div v-for="(event, idx) in result.timeline" :key="idx" class="flex gap-4 relative">
                  <div
                    class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 text-sm border-2"
                    :class="event.done
                      ? 'bg-green-50 dark:bg-green-900/30 border-green-400 text-green-600'
                      : event.active
                        ? 'bg-navy-50 dark:bg-navy-900/50 border-navy-500 text-navy-600 dark:text-navy-300 animate-pulse'
                        : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-300 dark:text-gray-600'"
                  >
                    <svg v-if="event.done" xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                    <svg v-else-if="event.active" xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="6"/></svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><circle cx="12" cy="12" r="6"/></svg>
                  </div>
                  <div class="flex-1 pb-2">
                    <div class="flex items-center gap-2">
                      <span class="text-sm font-semibold" :class="event.done || event.active ? 'text-navy-700 dark:text-white' : 'text-gray-400 dark:text-gray-600'">{{ event.label }}</span>
                      <span v-if="event.active" class="status-badge bg-navy-100 dark:bg-navy-900/60 text-navy-700 dark:text-navy-300 text-xs">In Progress</span>
                    </div>
                    <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{{ event.desc }}</p>
                    <p v-if="event.date" class="text-xs text-gray-400 dark:text-gray-500 mt-0.5 font-mono">{{ event.date }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Loan Summary -->
          <div class="bg-navy-50 dark:bg-gray-700 rounded-xl p-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <span class="text-gray-500 dark:text-gray-400 block text-xs">Loan Amount</span>
              <span class="font-semibold text-navy-700 dark:text-white">฿{{ result.loanAmount }}</span>
            </div>
            <div>
              <span class="text-gray-500 dark:text-gray-400 block text-xs">Property Value</span>
              <span class="font-semibold text-navy-700 dark:text-white">฿{{ result.propertyValue }}</span>
            </div>
            <div>
              <span class="text-gray-500 dark:text-gray-400 block text-xs">Loan Term</span>
              <span class="font-semibold text-navy-700 dark:text-white">{{ result.term }} years</span>
            </div>
            <div>
              <span class="text-gray-500 dark:text-gray-400 block text-xs">Insurance</span>
              <span class="font-semibold" :class="result.insurance ? 'text-amber-600' : 'text-green-600'">{{ result.insurance ? 'Required' : 'Not Required' }}</span>
            </div>
          </div>

          <!-- Cancellation CTA -->
          <div class="mt-5 pt-5 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-sm">
            <span class="text-gray-400 dark:text-gray-500">Questions? Contact your broker or our mortgage team.</span>
            <button @click="showCancel = true" class="text-red-400 hover:text-red-600 font-medium transition-colors">Request Cancellation</button>
          </div>
        </div>
      </Transition>

      <!-- No result -->
      <Transition name="slide-up">
        <div v-if="noResult" class="card text-center py-10 shadow">
          <div class="flex justify-center mb-3 text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg></div>
          <h3 class="font-semibold text-gray-700 dark:text-gray-300 mb-1">No Application Found</h3>
          <p class="text-sm text-gray-400 dark:text-gray-500">Please check your reference number or email and try again.</p>
        </div>
      </Transition>

      <!-- Cancel Modal -->
      <Transition name="fade">
        <div v-if="showCancel" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" @click.self="showCancel = false">
          <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-gray-100 dark:border-gray-700">
            <h3 class="font-display font-bold text-lg text-red-700 dark:text-red-400 mb-2">Request Cancellation</h3>
            <p class="text-sm text-gray-600 dark:text-gray-300 mb-4">Processing fees will be calculated based on how far your application has progressed. You have 2 days to confirm or withdraw.</p>
            <textarea class="input-field resize-none text-sm" rows="3" placeholder="Reason for cancellation (optional)..."></textarea>
            <div class="flex gap-3 mt-4">
              <button @click="showCancel = false" class="btn-outline text-sm py-2 flex-1">Keep Application</button>
              <button @click="showCancel = false" class="bg-red-500 hover:bg-red-600 text-white text-sm py-2 px-4 rounded-lg flex-1 transition-colors">Submit Request</button>
            </div>
          </div>
        </div>
      </Transition>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const searchQuery = ref('')
const result = ref(null)
const noResult = ref(false)
const showCancel = ref(false)

const demoIds = ['BL-00000001', 'BL-00000002']

const statusColors = {
  'Approved': 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  'Pending Review': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  'Credit Check': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  'Disbursed': 'bg-navy-100 text-navy-700 dark:bg-navy-900/40 dark:text-white',
  'Rejected': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
}

const demoApplications = {
  'BL-00000001': {
    id: 'BL-00000001', applicant: 'Somchai Jaidee', currentStatus: 'Credit Check',
    loanAmount: '4,500,000', propertyValue: '5,000,000', term: 25, insurance: true,
    timeline: [
      { label: 'Application Submitted', desc: 'Application received by BestLoans', date: '5 May 2026', done: true },
      { label: 'Broker Review', desc: 'Forwarded to BestLoans mortgage department', date: '6 May 2026', done: true },
      { label: 'Credit Check', desc: 'Verifying credit with Bureau of Credit Registration', date: '9 May 2026', done: false, active: true },
      { label: 'Insurance Review', desc: 'Loan > 90% of property — mortgage insurance offer pending', done: false },
      { label: 'Approval Decision', desc: 'Approval or rejection letter to be issued', done: false },
      { label: 'Deed & Signing', desc: 'Deed prepared and sent to external notary', done: false },
      { label: 'Disbursement', desc: 'Financial department releases loan funds', done: false },
    ]
  },
  'BL-00000002': {
    id: 'BL-00000002', applicant: 'Malee Srisuk', currentStatus: 'Approved',
    loanAmount: '2,800,000', propertyValue: '4,000,000', term: 20, insurance: false,
    timeline: [
      { label: 'Application Submitted', desc: 'Application received by broker', date: '20 Apr 2026', done: true },
      { label: 'Broker Review', desc: 'Broker approved within mandate', date: '22 Apr 2026', done: true },
      { label: 'Credit Check', desc: 'Credit verified successfully', date: '25 Apr 2026', done: true },
      { label: 'Insurance Review', desc: 'Not required — loan < 90% of property value', date: '25 Apr 2026', done: true },
      { label: 'Approval Decision', desc: 'Approval letter sent to applicant', date: '28 Apr 2026', done: true },
      { label: 'Deed & Signing', desc: 'Notary copy received, deed signed', date: '3 May 2026', done: true },
      { label: 'Disbursement', desc: 'Awaiting final disbursement request', done: false, active: true },
    ]
  }
}

function searchApp() {
  const q = searchQuery.value.trim()
  if (demoApplications[q]) { result.value = demoApplications[q]; noResult.value = false }
  else { result.value = null; noResult.value = true }
}
</script>

<style scoped>
.slide-up-enter-active, .slide-up-leave-active { transition: all 0.3s ease; }
.slide-up-enter-from, .slide-up-leave-to { opacity: 0; transform: translateY(12px); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
