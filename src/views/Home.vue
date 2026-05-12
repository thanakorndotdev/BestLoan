<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-navy-800 via-navy-700 to-navy-900 text-white overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <svg class="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" stroke-width="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)"/>
        </svg>
      </div>
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-gold-400 rounded-full opacity-10 blur-3xl"></div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 bg-white/10 text-gold-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-white/10">
            <span class="w-2 h-2 rounded-full bg-gold-400 animate-pulse"></span>
            Trusted by 50,000+ homeowners in Thailand
          </div>
          <h1 class="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
            Your Home.<br>
            <span class="text-gold-400">Our Mortgage.</span>
          </h1>
          <p class="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl">
            BestLoans makes the mortgage process transparent, fast, and stress-free. Apply online, track your application, and get expert support every step of the way.
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <RouterLink to="/apply" class="btn-primary text-base text-center">
              Start Your Application →
            </RouterLink>
            <RouterLink to="/status" class="btn-outline border-white/40 text-white hover:bg-white/10 hover:border-white text-base text-center dark:border-white/40 dark:text-white dark:hover:bg-white/10">
              Track Existing Application
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="bg-navy-700 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div v-for="stat in stats" :key="stat.label">
            <div class="text-2xl md:text-3xl font-display font-bold text-gold-400">{{ stat.value }}</div>
            <div class="text-xs md:text-sm text-gray-300 mt-1">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="py-20 bg-gray-50 dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <p class="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-2">Simple Process</p>
          <h2 class="section-title">How the Mortgage Process Works</h2>
          <p class="text-gray-500 dark:text-gray-400 mt-4 max-w-xl mx-auto">From your initial application to loan disbursement — here's what to expect at each stage.</p>
        </div>
        <div class="relative">
          <div class="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-gold-300 mx-24 z-0"></div>
          <div class="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
            <div
              v-for="(step, idx) in processSteps"
              :key="step.title"
              class="flex flex-col items-center text-center"
            >
              <div class="w-20 h-20 rounded-2xl bg-white dark:bg-gray-700 shadow-lg border-2 border-navy-100 dark:border-gray-600 flex items-center justify-center mb-4 hover:border-gold-400 hover:shadow-xl transition-all duration-200 group text-navy-600 dark:text-gray-300 group-hover:text-gold-500">
                <span v-html="step.icon"></span>
              </div>
              <div class="w-6 h-6 rounded-full bg-gold-400 text-navy-800 text-xs font-bold flex items-center justify-center mb-3">{{ idx + 1 }}</div>
              <h3 class="font-semibold text-navy-700 dark:text-white text-sm mb-1">{{ step.title }}</h3>
              <p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="py-20 bg-white dark:bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <p class="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-2">What We Offer</p>
          <h2 class="section-title">Mortgage Services</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="service in services"
            :key="service.title"
            class="card hover:shadow-xl hover:-translate-y-1 transition-all duration-200 border-t-4"
            :class="service.borderColor"
          >
            <div class="mb-4 text-navy-600 dark:text-gray-300" v-html="service.icon"></div>
            <h3 class="font-display font-bold text-lg text-navy-700 dark:text-white mb-2">{{ service.title }}</h3>
            <p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{{ service.desc }}</p>
            <RouterLink :to="service.link" class="mt-4 inline-flex items-center text-sm font-medium text-navy-600 dark:text-gold-400 hover:text-gold-500 transition-colors">
              Learn more →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="py-16 bg-gradient-to-r from-navy-700 to-navy-900">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="font-display text-3xl md:text-4xl font-bold text-white mb-4">Ready to Own Your Dream Home?</h2>
        <p class="text-gray-300 mb-8 text-lg">Apply online in minutes. Our team reviews applications within one business week.</p>
        <RouterLink to="/apply" class="btn-primary text-base inline-block">
          Apply for a Mortgage Today
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
const stats = [
  { value: '฿50B+', label: 'Loans Disbursed' },
  { value: '50,000+', label: 'Happy Homeowners' },
  { value: '98%', label: 'Approval Satisfaction' },
  { value: '< 1 Week', label: 'Average Decision Time' },
]

const processSteps = [
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z"/></svg>`,
    title: 'Submit Application',
    desc: 'Fill out your mortgage application online or through your broker.',
  },
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>`,
    title: 'Credit Check',
    desc: 'We verify your credit with the Bureau of Credit Registration.',
  },
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/></svg>`,
    title: 'Insurance Review',
    desc: 'If loan > 90% of house value, mortgage insurance is arranged.',
  },
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>`,
    title: 'Approval & Deed',
    desc: 'Receive your decision. If approved, a deed is prepared and signed.',
  },
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z"/></svg>`,
    title: 'Disbursement',
    desc: 'Funds are disbursed to you directly by our financial department.',
  },
]

const services = [
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg>`,
    title: 'Home Mortgage',
    desc: 'Competitive interest rates for purchasing your first home or investment property. Flexible repayment terms up to 30 years.',
    link: '/apply',
    borderColor: 'border-t-gold-400',
  },
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"/></svg>`,
    title: 'Broker Partnership',
    desc: 'Brokers can manage client applications, check mandates, and forward approved cases directly to our mortgage department.',
    link: '/dashboard',
    borderColor: 'border-t-navy-500',
  },
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>`,
    title: 'Application Tracking',
    desc: 'Real-time status updates from initial submission through credit check, approval, deed signing, and final disbursement.',
    link: '/status',
    borderColor: 'border-t-green-400',
  },
]
</script>
