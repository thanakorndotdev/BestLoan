<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Dashboard Header -->
    <div class="bg-navy-800 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p class="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-1">Broker Portal</p>
            <h1 class="font-display text-2xl md:text-3xl font-bold">Application Dashboard</h1>
            <p class="text-gray-400 text-sm mt-1">Manage and review client mortgage applications</p>
          </div>
          <div class="flex items-center gap-3">
            <div class="text-right">
              <div class="text-sm text-gray-400">Logged in as</div>
              <div class="font-semibold text-white">K. Wanchai (Broker)</div>
            </div>
            <div class="w-10 h-10 rounded-full bg-gold-400 text-navy-800 font-bold flex items-center justify-center">W</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Row -->
    <div class="bg-navy-700 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="stat in dashStats" :key="stat.label" class="text-center">
            <div class="text-xl md:text-2xl font-bold text-gold-300">{{ stat.value }}</div>
            <div class="text-xs text-gray-300">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col md:flex-row gap-4 mb-6 items-start md:items-center justify-between">
        <div class="flex flex-col sm:flex-row gap-3 flex-1">
          <input v-model="searchQ" class="input-field sm:max-w-xs text-sm" placeholder="Search by name or reference..." />
          <select v-model="filterStatus" class="input-field sm:max-w-44 text-sm">
            <option value="">All Status</option>
            <option v-for="s in allStatuses" :key="s" :value="s">{{ s }}</option>
          </select>
        </div>
        <button class="btn-primary text-sm py-2 px-5 whitespace-nowrap">+ New Application</button>
      </div>

      <!-- Applications Table -->
      <div class="card shadow p-0 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <tr>
                <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Applicant</th>
                <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Reference</th>
                <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Loan</th>
                <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Deadline</th>
                <th class="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
              <tr
                v-for="app in filteredApps"
                :key="app.id"
                class="hover:bg-navy-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
                @click="selectedApp = app"
              >
                <td class="px-5 py-4">
                  <div class="font-medium text-navy-800 dark:text-white">{{ app.name }}</div>
                  <div class="text-xs text-gray-400">{{ app.email }}</div>
                </td>
                <td class="px-5 py-4 font-mono text-gray-500 dark:text-gray-400 text-xs">{{ app.id }}</td>
                <td class="px-5 py-4">
                  <div class="font-medium text-navy-700 dark:text-white">฿{{ app.loan }}</div>
                  <div class="text-xs text-gray-400">{{ app.term }}yr · {{ app.channel }}</div>
                </td>
                <td class="px-5 py-4">
                  <span class="status-badge" :class="badgeClass(app.status)">{{ app.status }}</span>
                  <div v-if="app.insurance" class="text-xs text-amber-600 mt-1"><span class="inline-flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/></svg> Insurance req.</span></div>
                </td>
                <td class="px-5 py-4">
                  <span class="text-xs font-medium" :class="app.urgent ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'">
                    <span v-if="app.urgent" class="inline-block w-2 h-2 rounded-full bg-red-500 mr-1 align-middle"></span>{{ app.deadline }}
                  </span>
                </td>
                <td class="px-5 py-4">
                  <div class="flex gap-2">
                    <button v-if="app.status === 'Pending Review'" @click.stop="approve(app)" class="text-xs bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/70 px-2.5 py-1 rounded-lg font-medium transition-colors">Approve</button>
                    <button v-if="app.status === 'Pending Review'" @click.stop="reject(app)" class="text-xs bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/70 px-2.5 py-1 rounded-lg font-medium transition-colors">Reject</button>
                    <button v-if="app.status === 'Approved'" @click.stop="forward(app)" class="text-xs bg-navy-100 dark:bg-navy-900/40 text-navy-700 dark:text-navy-300 hover:bg-navy-200 dark:hover:bg-navy-900/70 px-2.5 py-1 rounded-lg font-medium transition-colors">Forward to BL</button>
                  </div>
                </td>
              </tr>
              <tr v-if="filteredApps.length === 0">
                <td colspan="6" class="text-center py-12 text-gray-400 text-sm">No applications found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Detail Side Panel -->
    <Transition name="slide-right">
      <div v-if="selectedApp" class="fixed inset-y-0 right-0 w-full sm:w-96 bg-white dark:bg-gray-800 shadow-2xl z-50 flex flex-col border-l border-gray-200 dark:border-gray-700">
        <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700 bg-navy-700 text-white">
          <h3 class="font-display font-bold">Application Detail</h3>
          <button @click="selectedApp = null" class="p-1.5 rounded-lg hover:bg-white/10 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div class="flex-1 overflow-y-auto p-6 space-y-5">
          <div>
            <h4 class="font-bold text-xl text-navy-700 dark:text-white">{{ selectedApp.name }}</h4>
            <p class="text-sm text-gray-400 font-mono">{{ selectedApp.id }}</p>
          </div>
          <span class="status-badge" :class="badgeClass(selectedApp.status)">{{ selectedApp.status }}</span>

          <div class="grid grid-cols-2 gap-3 text-sm">
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              <div class="text-xs text-gray-400 mb-0.5">Email</div>
              <div class="font-medium text-navy-700 dark:text-white break-all">{{ selectedApp.email }}</div>
            </div>
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              <div class="text-xs text-gray-400 mb-0.5">Channel</div>
              <div class="font-medium text-navy-700 dark:text-white capitalize">{{ selectedApp.channel }}</div>
            </div>
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              <div class="text-xs text-gray-400 mb-0.5">Loan Amount</div>
              <div class="font-medium text-navy-700 dark:text-white">฿{{ selectedApp.loan }}</div>
            </div>
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              <div class="text-xs text-gray-400 mb-0.5">Property Value</div>
              <div class="font-medium text-navy-700 dark:text-white">฿{{ selectedApp.propertyValue }}</div>
            </div>
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              <div class="text-xs text-gray-400 mb-0.5">Term</div>
              <div class="font-medium text-navy-700 dark:text-white">{{ selectedApp.term }} years</div>
            </div>
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              <div class="text-xs text-gray-400 mb-0.5">Insurance</div>
              <div class="font-medium" :class="selectedApp.insurance ? 'text-amber-600' : 'text-green-600'">{{ selectedApp.insurance ? 'Required' : 'Not Required' }}</div>
            </div>
          </div>

          <div class="bg-amber-50 dark:bg-amber-900/30 border border-amber-100 dark:border-amber-700 rounded-lg p-3 text-xs text-amber-700 dark:text-amber-300" v-if="selectedApp.urgent">
            ⏰ <strong>Deadline approaching!</strong> Decision must be sent within one week of receipt.
          </div>

          <div v-if="selectedApp.notes" class="text-sm">
            <div class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Notes</div>
            <p class="text-gray-600 dark:text-gray-300">{{ selectedApp.notes }}</p>
          </div>
        </div>
        <div class="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex gap-3">
          <button v-if="selectedApp.status === 'Pending Review'" @click="approve(selectedApp); selectedApp = null" class="flex-1 bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors">Approve</button>
          <button v-if="selectedApp.status === 'Pending Review'" @click="reject(selectedApp); selectedApp = null" class="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors">Reject</button>
          <button v-if="selectedApp.status === 'Approved'" @click="forward(selectedApp); selectedApp = null" class="flex-1 btn-primary py-2.5 text-sm">Forward to BestLoans</button>
        </div>
      </div>
    </Transition>
    <div v-if="selectedApp" class="fixed inset-0 bg-black/30 z-40" @click="selectedApp = null"></div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const searchQ = ref('')
const filterStatus = ref('')
const selectedApp = ref(null)

const allStatuses = ['Pending Review', 'Approved', 'Rejected', 'Forwarded to BestLoans', 'Disbursed']

const dashStats = [
  { value: '24', label: 'Total Applications' },
  { value: '8', label: 'Pending Review' },
  { value: '11', label: 'Approved' },
  { value: '3', label: 'Urgent (≤2 days)' },
]

const applications = ref([
  { id: 'BL-00000001', name: 'Somchai Jaidee', email: 'somchai@gmail.com', loan: '4,500,000', propertyValue: '5,000,000', term: 25, channel: 'broker', status: 'Pending Review', deadline: '12 May 2026', urgent: true, insurance: true, notes: 'Client applied via broker. Loan exceeds 90% of property value — insurance required.' },
  { id: 'BL-00000002', name: 'Malee Srisuk', email: 'malee@email.com', loan: '2,800,000', propertyValue: '4,000,000', term: 20, channel: 'broker', status: 'Approved', deadline: '14 May 2026', urgent: false, insurance: false, notes: 'Credit check passed. Waiting for deed to be signed by notary.' },
  { id: 'BL-00000003', name: 'Prayuth Ngamchai', email: 'prayuth@co.th', loan: '6,300,000', propertyValue: '7,000,000', term: 30, channel: 'direct', status: 'Pending Review', deadline: '13 May 2026', urgent: true, insurance: false, notes: 'Applied directly — eligible for rate reduction.' },
  { id: 'BL-00000004', name: 'Arisa Thongkam', email: 'arisa@mail.com', loan: '1,500,000', propertyValue: '2,500,000', term: 15, channel: 'broker', status: 'Rejected', deadline: '—', urgent: false, insurance: false, notes: 'Credit check failed. Rejection letter sent.' },
  { id: 'BL-00000005', name: 'Krit Sukhum', email: 'krit@example.com', loan: '3,200,000', propertyValue: '3,800,000', term: 20, channel: 'broker', status: 'Forwarded to BestLoans', deadline: '—', urgent: false, insurance: false, notes: 'Approved by broker, forwarded to BestLoans for disbursement.' },
  { id: 'BL-00000006', name: 'Nisa Wannarot', email: 'nisa@biz.th', loan: '8,100,000', propertyValue: '9,000,000', term: 30, channel: 'direct', status: 'Disbursed', deadline: '—', urgent: false, insurance: true, notes: 'Fully disbursed. Insurance contract started.' },
])

const filteredApps = computed(() =>
  applications.value.filter(a => {
    const matchSearch = !searchQ.value || a.name.toLowerCase().includes(searchQ.value.toLowerCase()) || a.id.includes(searchQ.value)
    const matchStatus = !filterStatus.value || a.status === filterStatus.value
    return matchSearch && matchStatus
  })
)

const badgeClass = (status) => ({
  'Pending Review': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  'Approved': 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  'Rejected': 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400',
  'Forwarded to BestLoans': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  'Disbursed': 'bg-navy-100 text-navy-700 dark:bg-navy-900/40 dark:text-white',
}[status] || 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300')

function approve(app) { const a = applications.value.find(x => x.id === app.id); if (a) a.status = 'Approved' }
function reject(app) { const a = applications.value.find(x => x.id === app.id); if (a) a.status = 'Rejected' }
function forward(app) { const a = applications.value.find(x => x.id === app.id); if (a) a.status = 'Forwarded to BestLoans' }
</script>

<style scoped>
.slide-right-enter-active, .slide-right-leave-active { transition: transform 0.3s ease; }
.slide-right-enter-from, .slide-right-leave-to { transform: translateX(100%); }
</style>
