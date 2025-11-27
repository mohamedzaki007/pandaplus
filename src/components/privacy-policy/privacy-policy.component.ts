import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-20 px-4 md:px-8 min-h-screen bg-gray-50 dark:bg-[#050811] transition-colors duration-300">
      <div class="max-w-4xl mx-auto">
        <!-- Card Container with Neon Glow -->
        <div class="relative bg-white dark:bg-[#0b1226] rounded-3xl border border-gray-200 dark:border-white/10 p-8 md:p-12 shadow-xl dark:shadow-[0_0_40px_rgba(139,92,246,0.1)] overflow-hidden">
          
          <!-- Background Decorative Elements -->
          <div class="absolute top-0 right-0 w-64 h-64 bg-brand-purple/5 dark:bg-brand-purple/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <div class="absolute bottom-0 left-0 w-64 h-64 bg-brand-blue/5 dark:bg-brand-blue/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

          <div class="relative z-10">
            <!-- Header -->
            <div class="text-center mb-12">
              <h1 class="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue mb-4">
                Privacy Policy
              </h1>
              <p class="text-gray-500 dark:text-gray-400 text-sm uppercase tracking-widest font-semibold">
                Last Updated: {{ currentDate | date:'longDate' }}
              </p>
            </div>

            <!-- Content -->
            <div class="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
              <p class="lead text-xl">
                At Panda Plus, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you submit your information through our Facebook or Instagram lead forms or through our website <a href="https://pandaplus.ae" class="text-brand-purple hover:underline">pandaplus.ae</a>.
              </p>

              <div class="policy-section">
                <h3>1. Information We Collect</h3>
                <p>When you fill out our lead form, we may collect the following information:</p>
                <ul>
                  <li>Full Name</li>
                  <li>Phone Number</li>
                  <li>Email Address</li>
                  <li>City</li>
                  <li>Any additional details you choose to provide</li>
                </ul>
              </div>

              <div class="policy-section">
                <h3>2. How We Use Your Information</h3>
                <p>We use your information for legitimate business purposes, including:</p>
                <ul>
                  <li>Contacting you regarding our services, offers, and inquiries</li>
                  <li>Providing customer support and follow-ups</li>
                  <li>Processing appointment requests, bookings, or service-related communication</li>
                  <li>Improving our services, marketing campaigns, and customer experience</li>
                  <li>Internal record keeping and analytics</li>
                </ul>
                <p class="font-medium mt-4 p-4 bg-brand-purple/5 dark:bg-brand-purple/10 rounded-xl border-l-4 border-brand-purple">
                  We do not sell, rent, or share your personal data with any third party without your consent, except where required by law.
                </p>
              </div>

              <div class="policy-section">
                <h3>3. Data Protection</h3>
                <p>We implement appropriate technical and organizational measures to keep your personal data secure.</p>
                <p>Only authorized team members at Panda Plus have access to your information for the purposes described above.</p>
              </div>

              <div class="policy-section">
                <h3>4. Your Rights</h3>
                <p>As a user, you have the right to:</p>
                <ul>
                  <li>Request access to the personal data we hold about you</li>
                  <li>Ask us to update, correct, or delete your information</li>
                  <li>Withdraw your consent to be contacted at any time</li>
                  <li>Request information about how your data is being processed</li>
                </ul>
                <p>To exercise any of these rights, just contact us through the information below.</p>
              </div>

              <div class="policy-section">
                <h3>5. Data Retention</h3>
                <p>We retain your personal information only for as long as necessary to:</p>
                <ul>
                  <li>Provide the services you requested</li>
                  <li>Fulfill legal or regulatory obligations</li>
                  <li>Maintain records for internal purposes</li>
                </ul>
                <p>Once the data is no longer needed, it is securely deleted.</p>
              </div>

              <div class="policy-section contact-box mt-12 p-8 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-200 dark:border-white/10">
                <h3 class="mt-0 mb-6 text-2xl font-bold text-gray-900 dark:text-white">6. Contact Us</h3>
                <p class="mb-6">If you have any questions about this Privacy Policy or how we handle your data, you can contact us at:</p>
                <div class="space-y-3 not-prose">
                  <div class="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <span class="text-2xl">📧</span>
                    <a href="mailto:info@pandaplus.ae" class="hover:text-brand-purple transition-colors">info@pandaplus.ae</a>
                  </div>
                  <div class="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <span class="text-2xl">📞</span>
                    <a href="tel:+971507143021" class="hover:text-brand-purple transition-colors">+971 50 714 3021</a>
                  </div>
                  <div class="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <span class="text-2xl">🌐</span>
                    <a href="https://pandaplus.ae" target="_blank" class="hover:text-brand-purple transition-colors">https://pandaplus.ae</a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .policy-section {
      margin-bottom: 2.5rem;
    }
    h3 {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
      color: inherit;
      background: linear-gradient(to right, #8b5cf6, #3b82f6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      display: inline-block;
    }
    ul {
      list-style-type: none;
      padding-left: 0;
    }
    li {
      position: relative;
      padding-left: 1.5rem;
      margin-bottom: 0.5rem;
    }
    li::before {
      content: '•';
      color: #8b5cf6;
      position: absolute;
      left: 0;
      font-weight: bold;
    }
  `]
})
export class PrivacyPolicyComponent {
  currentDate = new Date();
}




