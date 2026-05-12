<template>
  <div>
    <!-- Hero -->
    <section class="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-gold-400 font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
        <h1 class="font-display text-4xl md:text-5xl font-bold mb-5">Thailand's Trusted<br>Mortgage Partner</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
          BestLoans has helped over 50,000 Thai families own their dream homes since 2001. We connect clients with brokers and handle every stage of the mortgage process with transparency and care.
        </p>
      </div>
    </section>

    <!-- Who We Serve -->
    <section class="py-20 bg-white dark:bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="section-title">Who We Serve</h2>
          <p class="text-gray-500 dark:text-gray-400 mt-3">Our platform connects multiple stakeholders in the mortgage journey.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="role in roles" :key="role.title" class="card hover:shadow-lg transition-shadow text-center">
            <div class="flex justify-center mb-4 text-navy-600 dark:text-gray-300" v-html="role.icon"></div>
            <h3 class="font-display font-bold text-lg text-navy-700 dark:text-white mb-2">{{ role.title }}</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ role.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Explanation -->
    <section class="py-20 bg-gray-50 dark:bg-gray-800">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="section-title">Our Mortgage Process</h2>
          <p class="text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto">Understanding your journey from application to disbursement.</p>
        </div>
        <div class="space-y-4">
          <div v-for="(item, idx) in processDetails" :key="idx" class="card flex gap-4 hover:shadow-md transition-shadow">
            <div class="w-10 h-10 rounded-xl bg-navy-700 text-gold-400 font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5">
              {{ idx + 1 }}
            </div>
            <div>
              <h4 class="font-semibold text-navy-700 dark:text-white mb-1">{{ item.title }}</h4>
              <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Cancellation Policy -->
    <section class="py-16 bg-white dark:bg-gray-900">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="card border-l-4 border-l-amber-400 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-500">
          <h3 class="font-display font-bold text-xl text-navy-700 dark:text-white mb-3 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 flex-shrink-0 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z"/>
            </svg>
            Cancellation Policy
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
            Clients may request cancellation at any point during the application process. Processing fees are calculated based on how far the application has progressed.
          </p>
          <ul class="text-sm text-gray-600 dark:text-gray-300 space-y-1 list-disc list-inside">
            <li>A cancellation request gives you <strong>2 days</strong> to confirm or withdraw.</li>
            <li>If the loan has been disbursed, it must first be recalled before cancellation can proceed.</li>
            <li>If an insurance contract was drawn, it will be annulled as part of the cancellation process.</li>
            <li>If a deed was signed, it will be annulled by the mortgage department.</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="py-20 bg-gray-50 dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <h2 class="section-title">Our Team</h2>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div v-for="member in team" :key="member.name" class="text-center">
            <div class="w-20 h-20 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow" :class="[member.bg, member.textColor]" v-html="member.avatar"></div>
            <div class="font-semibold text-navy-700 dark:text-white text-sm">{{ member.name }}</div>
            <div class="text-xs text-gray-400">{{ member.role }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const roles = [
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>`,
    title: 'Clients',
    desc: 'Homebuyers who apply for mortgage loans. They can work with a broker or apply directly to BestLoans. Clients can track status and inquire at any stage.',
  },
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>`,
    title: 'Brokers',
    desc: 'Licensed intermediaries who manage client applications within their mandate. Brokers review, approve, or forward applications to BestLoans within one business week.',
  },
  {
    icon: `<svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z"/></svg>`,
    title: 'BestLoans',
    desc: 'Our mortgage, insurance, and financial departments work together to handle credit checks, insurance offers, deed preparation, and final loan disbursement.',
  },
]

const processDetails = [
  { title: 'Application Submission', desc: 'A client submits a mortgage application — either through a broker or directly to BestLoans. Brokers review applications within their authorized mandate.' },
  { title: 'Broker or Direct Review', desc: "If within the broker's mandate, the broker reviews and sends an approval or rejection within one week. If the broker cannot reply within one week, the client may apply directly — and may qualify for a rate reduction." },
  { title: 'Credit Verification', desc: "BestLoans' mortgage department checks the client's credit with the Bureau of Credit Registration to assess creditworthiness." },
  { title: 'Mortgage Insurance (if applicable)', desc: "If the loan exceeds 90% of the property's total value, the mortgage department requests a mortgage insurance offer from the insurance department before making a decision." },
  { title: 'Approval or Rejection', desc: 'BestLoans issues a decision. An approved client receives an offer which they can accept or reject.' },
  { title: 'Deed Preparation & Notary', desc: 'Upon client acceptance, the mortgage department prepares a deed and sends it to an external notary for signature. A signed copy is returned and the insurance contract begins.' },
  { title: 'Disbursement', desc: 'The mortgage department submits a disbursement request to the financial department, which then notifies the client of the fund release.' },
]

const team = [
  { avatar: `<svg xmlns="http://www.w3.org/2000/svg" class="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"/></svg>`, name: 'Wanchai Siri', role: 'Senior Broker', bg: 'bg-navy-100', textColor: 'text-navy-700' },
  { avatar: `<svg xmlns="http://www.w3.org/2000/svg" class="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg>`, name: 'Praewa Lim', role: 'Mortgage Officer', bg: 'bg-gold-300', textColor: 'text-navy-800' },
  { avatar: `<svg xmlns="http://www.w3.org/2000/svg" class="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z"/></svg>`, name: 'Nattawut K.', role: 'Legal & Notary', bg: 'bg-green-100', textColor: 'text-green-700' },
  { avatar: `<svg xmlns="http://www.w3.org/2000/svg" class="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z"/></svg>`, name: 'Siriporn T.', role: 'Financial Dept.', bg: 'bg-blue-100', textColor: 'text-blue-700' },
]
</script>
