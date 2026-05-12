<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Header -->
      <div class="text-center mb-10">
        <p class="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-2">Mortgage Application</p>
        <h1 class="section-title">Apply for Your Mortgage</h1>
        <p class="text-gray-500 dark:text-gray-400 mt-3">Complete the form below. Our team will review your application within one business week.</p>
      </div>

      <!-- Step Indicator -->
      <div class="flex items-center justify-between mb-10 px-4">
        <template v-for="(step, idx) in steps" :key="step.label">
          <div class="flex flex-col items-center">
            <div
              class="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300"
              :class="idx < currentStep
                ? 'bg-green-500 text-white'
                : idx === currentStep
                  ? 'bg-navy-700 text-white shadow-lg scale-110'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400'"
            >
              <svg v-if="idx < currentStep" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <span v-else>{{ idx + 1 }}</span>
            </div>
            <span class="text-xs mt-1 font-medium" :class="idx === currentStep ? 'text-navy-700 dark:text-white' : 'text-gray-400'">
              {{ step.label }}
            </span>
          </div>
          <div v-if="idx < steps.length - 1" class="flex-1 h-0.5 mx-2 transition-colors duration-300"
            :class="idx < currentStep ? 'bg-green-400' : 'bg-gray-200 dark:bg-gray-700'">
          </div>
        </template>
      </div>

      <!-- Form Card -->
      <div class="card shadow-lg">
        <Transition name="slide-up" mode="out-in">

          <!-- Step 1: Personal Info -->
          <div v-if="currentStep === 0" key="step1">
            <h2 class="font-display text-xl font-bold text-navy-700 dark:text-white mb-6">Personal Information</h2>
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="label">First Name *</label>
                  <input v-model="form.firstName" class="input-field" placeholder="Somchai" />
                </div>
                <div>
                  <label class="label">Last Name *</label>
                  <input v-model="form.lastName" class="input-field" placeholder="Jaidee" />
                </div>
              </div>
              <div>
                <label class="label">National ID / Passport *</label>
                <input v-model="form.nationalId" class="input-field" placeholder="1234567890123" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="label">Phone Number *</label>
                  <input v-model="form.phone" class="input-field" placeholder="+66 8X XXX XXXX" />
                </div>
                <div>
                  <label class="label">Email Address *</label>
                  <input v-model="form.email" type="email" class="input-field" placeholder="somchai@email.com" />
                </div>
              </div>
              <div>
                <label class="label">Date of Birth *</label>
                <input v-model="form.dob" type="date" class="input-field" />
              </div>
              <div>
                <label class="label">Current Address *</label>
                <textarea v-model="form.address" class="input-field resize-none" rows="2" placeholder="123 Sukhumvit Rd, Bangkok"></textarea>
              </div>
            </div>
          </div>

          <!-- Step 2: Loan Details -->
          <div v-else-if="currentStep === 1" key="step2">
            <h2 class="font-display text-xl font-bold text-navy-700 dark:text-white mb-6">Loan Details</h2>
            <div class="space-y-4">
              <div>
                <label class="label">Property Address *</label>
                <textarea v-model="form.propertyAddress" class="input-field resize-none" rows="2" placeholder="Property being purchased..."></textarea>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="label">Total Property Value (฿) *</label>
                  <input v-model="form.propertyValue" type="number" class="input-field" placeholder="5,000,000" />
                </div>
                <div>
                  <label class="label">Loan Amount Requested (฿) *</label>
                  <input v-model="form.loanAmount" type="number" class="input-field" placeholder="4,500,000" />
                </div>
              </div>

              <div v-if="needsInsurance" class="bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-lg p-4 flex gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 flex-shrink-0 text-amber-500" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/></svg>
                <div class="text-sm text-amber-800 dark:text-amber-300">
                  <strong>Mortgage Insurance Required:</strong> Your loan amount exceeds 90% of the property value.
                </div>
              </div>

              <div>
                <label class="label">Loan Term *</label>
                <select v-model="form.loanTerm" class="input-field">
                  <option value="">Select term</option>
                  <option value="10">10 years</option>
                  <option value="15">15 years</option>
                  <option value="20">20 years</option>
                  <option value="25">25 years</option>
                  <option value="30">30 years</option>
                </select>
              </div>
              <div>
                <label class="label">Application Channel *</label>
                <div class="grid grid-cols-2 gap-3 mt-1">
                  <label
                    v-for="ch in channels"
                    :key="ch.value"
                    class="flex items-center gap-3 border-2 rounded-xl p-3 cursor-pointer transition-all"
                    :class="form.channel === ch.value
                      ? 'border-navy-600 bg-navy-50 dark:bg-navy-900/50 dark:border-navy-400'
                      : 'border-gray-200 dark:border-gray-600 hover:border-navy-300 dark:hover:border-navy-500'"
                  >
                    <input type="radio" :value="ch.value" v-model="form.channel" class="sr-only" />
                    <span v-html="ch.icon"></span>
                    <div>
                      <div class="text-sm font-semibold text-navy-700 dark:text-white">{{ ch.label }}</div>
                      <div class="text-xs text-gray-500 dark:text-gray-400">{{ ch.desc }}</div>
                    </div>
                  </label>
                </div>
              </div>

              <div v-if="form.channel === 'direct'" class="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-lg p-4 text-sm text-green-800 dark:text-green-300">
                <span class="inline-flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z"/></svg> <strong>Rate Reduction Eligible:</strong></span> Applying directly may qualify you for a reduced interest rate.
              </div>
            </div>
          </div>

          <!-- Step 3: Financial Profile -->
          <div v-else-if="currentStep === 2" key="step3">
            <h2 class="font-display text-xl font-bold text-navy-700 dark:text-white mb-6">Financial Profile</h2>
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="label">Employment Status *</label>
                  <select v-model="form.employment" class="input-field">
                    <option value="">Select</option>
                    <option value="employed">Employed (Full-time)</option>
                    <option value="self">Self-employed</option>
                    <option value="business">Business Owner</option>
                    <option value="retired">Retired</option>
                  </select>
                </div>
                <div>
                  <label class="label">Monthly Income (฿) *</label>
                  <input v-model="form.income" type="number" class="input-field" placeholder="80,000" />
                </div>
              </div>
              <div>
                <label class="label">Employer / Company Name</label>
                <input v-model="form.employer" class="input-field" placeholder="Company name" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="label">Existing Monthly Debt (฿)</label>
                  <input v-model="form.debt" type="number" class="input-field" placeholder="0" />
                </div>
                <div>
                  <label class="label">Credit Score (if known)</label>
                  <input v-model="form.creditScore" type="number" class="input-field" placeholder="700" />
                </div>
              </div>
              <div>
                <label class="label">Down Payment Available (฿) *</label>
                <input v-model="form.downPayment" type="number" class="input-field" placeholder="500,000" />
              </div>
              <div>
                <label class="label">Do you have an existing broker?</label>
                <input v-model="form.brokerName" class="input-field" placeholder="Broker name or leave blank" />
              </div>
            </div>
          </div>

          <!-- Step 4: Review & Submit -->
          <div v-else-if="currentStep === 3" key="step4">
            <h2 class="font-display text-xl font-bold text-navy-700 dark:text-white mb-6">Review & Submit</h2>
            <div class="space-y-4">
              <div class="bg-navy-50 dark:bg-gray-700 rounded-xl p-5 space-y-3">
                <div class="grid grid-cols-2 gap-2 text-sm">
                  <div class="text-gray-500 dark:text-gray-400">Applicant</div>
                  <div class="font-medium text-navy-700 dark:text-white">{{ form.firstName }} {{ form.lastName }}</div>
                  <div class="text-gray-500 dark:text-gray-400">Email</div>
                  <div class="font-medium text-navy-700 dark:text-white">{{ form.email }}</div>
                  <div class="text-gray-500 dark:text-gray-400">Loan Amount</div>
                  <div class="font-medium text-navy-700 dark:text-white">฿{{ Number(form.loanAmount).toLocaleString() }}</div>
                  <div class="text-gray-500 dark:text-gray-400">Property Value</div>
                  <div class="font-medium text-navy-700 dark:text-white">฿{{ Number(form.propertyValue).toLocaleString() }}</div>
                  <div class="text-gray-500 dark:text-gray-400">Loan Term</div>
                  <div class="font-medium text-navy-700 dark:text-white">{{ form.loanTerm }} years</div>
                  <div class="text-gray-500 dark:text-gray-400">Channel</div>
                  <div class="font-medium text-navy-700 dark:text-white capitalize">{{ form.channel }}</div>
                  <div v-if="needsInsurance" class="text-amber-600">Insurance</div>
                  <div v-if="needsInsurance" class="font-medium text-amber-700 dark:text-amber-400">Required</div>
                </div>
              </div>
              <div class="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
                By submitting this application, you consent to BestLoans verifying your credit with the Bureau of Credit Registration and contacting you regarding your application.
              </div>
              <label class="flex items-start gap-3 cursor-pointer group">
                <input v-model="form.agreed" type="checkbox" class="mt-0.5 w-4 h-4 accent-navy-700" />
                <span class="text-sm text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-white">I confirm all information provided is accurate and I agree to the <span class="text-navy-600 dark:text-gold-400 underline">Terms & Conditions</span>.</span>
              </label>
            </div>
          </div>

        </Transition>

        <!-- Navigation Buttons -->
        <div class="flex justify-between mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
          <button v-if="currentStep > 0" @click="currentStep--" class="btn-outline text-sm py-2 px-5">← Back</button>
          <div v-else></div>
          <button v-if="currentStep < steps.length - 1" @click="nextStep" class="btn-primary text-sm py-2 px-5">Continue →</button>
          <button v-else @click="submitForm" :disabled="!form.agreed || submitted" class="btn-primary text-sm py-2 px-5 disabled:opacity-50 disabled:cursor-not-allowed">
            <span v-if="submitted" class="inline-flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg> Submitted!</span>
            <span v-else>Submit Application</span>
          </button>
        </div>
      </div>

      <!-- Success Message -->
      <Transition name="slide-up">
        <div v-if="submitted" class="mt-6 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-2xl p-6 text-center">
          <div class="flex justify-center mb-3 text-green-500"><svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"/></svg></div>
          <h3 class="font-display font-bold text-xl text-green-800 dark:text-green-400 mb-2">Application Submitted!</h3>
          <p class="text-green-700 dark:text-green-300 text-sm mb-1">Your reference number: <strong class="font-mono">{{ referenceId }}</strong></p>
          <p class="text-green-600 dark:text-green-400 text-sm">You will receive a decision within <strong>one business week</strong>.</p>
          <RouterLink to="/status" class="mt-4 inline-block btn-primary text-sm">Track Application Status →</RouterLink>
        </div>
      </Transition>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentStep = ref(0)
const submitted = ref(false)
const referenceId = ref('')

const steps = [
  { label: 'Personal' },
  { label: 'Loan' },
  { label: 'Financial' },
  { label: 'Review' },
]

const channels = [
  {
    value: 'broker',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-navy-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>',
    label: 'Via Broker',
    desc: 'Handled by your broker first',
  },
  {
    value: 'direct',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-navy-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"/></svg>',
    label: 'Direct to BestLoans',
    desc: 'Apply directly — rate reduction may apply',
  },
]

const form = ref({
  firstName: '', lastName: '', nationalId: '', phone: '', email: '', dob: '', address: '',
  propertyAddress: '', propertyValue: '', loanAmount: '', loanTerm: '', channel: 'broker',
  employment: '', income: '', employer: '', debt: '', creditScore: '', downPayment: '', brokerName: '',
  agreed: false,
})

const needsInsurance = computed(() => {
  const val = parseFloat(form.value.propertyValue)
  const loan = parseFloat(form.value.loanAmount)
  return val > 0 && loan > 0 && (loan / val) > 0.9
})

function nextStep() {
  if (currentStep.value < steps.length - 1) currentStep.value++
}

function submitForm() {
  referenceId.value = 'BL-' + Date.now().toString().slice(-8)
  submitted.value = true
}
</script>

<style scoped>
.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.25s ease;
}
.slide-up-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
