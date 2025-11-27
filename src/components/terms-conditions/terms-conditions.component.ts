import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-terms-conditions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-20 px-4 md:px-8 min-h-screen bg-gray-50 dark:bg-[#050811] transition-colors duration-300">
      <div class="max-w-4xl mx-auto">
        <!-- Card Container with Neon Glow -->
        <div class="relative bg-white dark:bg-[#0b1226] rounded-3xl border border-gray-200 dark:border-white/10 p-8 md:p-12 shadow-xl dark:shadow-[0_0_40px_rgba(59,130,246,0.1)] overflow-hidden">
          
          <!-- Background Decorative Elements -->
          <div class="absolute top-0 left-0 w-64 h-64 bg-brand-blue/5 dark:bg-brand-blue/10 rounded-full blur-[80px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
          <div class="absolute bottom-0 right-0 w-64 h-64 bg-brand-purple/5 dark:bg-brand-purple/10 rounded-full blur-[80px] translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

          <div class="relative z-10">
            <!-- Header -->
            <div class="text-center mb-12">
              <h1 class="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple mb-4">
                Terms & Conditions
              </h1>
              <p class="text-gray-500 dark:text-gray-400 text-sm uppercase tracking-widest font-semibold">
                Last Updated: {{ currentDate | date:'longDate' }}
              </p>
            </div>

            <!-- Content -->
            <div class="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
              <p class="lead text-xl">
                Welcome to Panda Plus (<a href="https://pandaplus.ae" class="text-brand-blue hover:underline">https://pandaplus.ae</a>).
                By accessing or using our website or submitting your information through our online forms, you agree to the following Terms & Conditions.
              </p>

              <div class="policy-section">
                <h3>1. Use of Our Services</h3>
                <p>By interacting with Panda Plus, you agree to:</p>
                <ul>
                  <li>Provide accurate and truthful information</li>
                  <li>Not misuse our services or engage in fraudulent activity</li>
                  <li>Understand that we may contact you using the information you provide (phone, email, or messages)</li>
                </ul>
              </div>

              <div class="policy-section">
                <h3>2. Service Information</h3>
                <p>Panda Plus offers premium services tailored to customer needs. We reserve the right to:</p>
                <ul>
                  <li>Modify or update service details at any time</li>
                  <li>Change pricing, offers, or promotions without prior notice</li>
                  <li>Refuse service in cases of misuse or violation of policy</li>
                </ul>
              </div>

              <div class="policy-section">
                <h3>3. User Data & Communications</h3>
                <p>By submitting your information, you consent to:</p>
                <ul>
                  <li>Being contacted regarding inquiries, bookings, offers, or updates</li>
                  <li>Receiving communication via WhatsApp, SMS, phone call, or email</li>
                </ul>
                <p class="text-sm italic mt-2 text-gray-500 dark:text-gray-400">Your data is handled according to our Privacy Policy.</p>
              </div>

              <div class="policy-section">
                <h3>4. Intellectual Property</h3>
                <p>All content on this website—including text, images, branding, and design—is the property of Panda Plus. Copying, modifying, or redistributing any content without permission is strictly prohibited.</p>
              </div>

              <div class="policy-section">
                <h3>5. Third-Party Links</h3>
                <p>Our website may contain links to external websites. We are not responsible for:</p>
                <ul>
                  <li>Content on third-party sites</li>
                  <li>Their privacy practices</li>
                  <li>Any damages or issues resulting from using those websites</li>
                </ul>
              </div>

              <div class="policy-section">
                <h3>6. Limitation of Liability</h3>
                <p>Panda Plus is not liable for:</p>
                <ul>
                  <li>Any indirect, incidental, or consequential damages</li>
                  <li>Service interruptions or technical issues</li>
                  <li>User misuse of our website or information</li>
                </ul>
                <p class="font-medium">You use our services at your own risk.</p>
              </div>

              <div class="policy-section">
                <h3>7. Changes to Terms</h3>
                <p>We may update these Terms & Conditions at any time. Changes take effect immediately once published on the website.</p>
              </div>

              <div class="policy-section contact-box mt-12 p-8 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-200 dark:border-white/10">
                <h3 class="mt-0 mb-6 text-2xl font-bold text-gray-900 dark:text-white">8. Contact Information</h3>
                <p class="mb-6">If you have questions about these Terms, you can reach us at:</p>
                <div class="space-y-3 not-prose">
                  <div class="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <span class="text-2xl">📧</span>
                    <a href="mailto:info@pandaplus.ae" class="hover:text-brand-blue transition-colors">info@pandaplus.ae</a>
                  </div>
                  <div class="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <span class="text-2xl">📞</span>
                    <a href="tel:+971507143021" class="hover:text-brand-blue transition-colors">+971 50 714 3021</a>
                  </div>
                  <div class="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <span class="text-2xl">🌐</span>
                    <a href="https://pandaplus.ae" target="_blank" class="hover:text-brand-blue transition-colors">https://pandaplus.ae</a>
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
      background: linear-gradient(to right, #3b82f6, #8b5cf6);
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
      color: #3b82f6;
      position: absolute;
      left: 0;
      font-weight: bold;
    }
  `]
})
export class TermsConditionsComponent {
  currentDate = new Date();
}




