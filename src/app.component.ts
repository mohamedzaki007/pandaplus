import { Component, ChangeDetectionStrategy, effect, signal, Renderer2, ElementRef, inject, computed, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { CoverComponent } from './components/cover/cover.component';
import { WebServicesComponent } from './components/web-services/web-services.component';
import { MarketingServicesComponent } from './components/marketing-services/marketing-services.component';
import { FooterComponent } from './components/footer/footer.component';
import { TranslationService } from './services/translation.service';
import { AdvantagesComponent } from './components/advantages/advantages.component';
import { ServicesHighlightComponent } from './components/services-highlight/services-highlight.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { BackToTopButtonComponent } from './components/back-to-top-button/back-to-top-button.component';
import { PromoPopupComponent } from './components/promo-popup/promo-popup.component';
import { ChatbotFabComponent } from './components/chatbot-fab/chatbot-fab.component';
import { ChatbotComponent } from './components/chatbot/chatbot.component';
import { ChatbotHintComponent } from './components/chatbot-hint/chatbot-hint.component';
import { AiRecommenderComponent } from './components/ai-recommender/ai-recommender.component';
import { RequestQuoteFabComponent } from './components/request-quote-fab/request-quote-fab.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { ContactUsComponent } from './components/contact-us/contact-us.component';
import { FaqComponent } from './components/faq/faq.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';

type PageType = 'cover' | 'web' | 'marketing' | 'about' | 'contact' | 'privacy' | 'terms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    HeaderComponent,
    CoverComponent,
    WebServicesComponent,
    MarketingServicesComponent,
    FooterComponent,
    AdvantagesComponent,
    ServicesHighlightComponent,
    TestimonialsComponent,
    BackToTopButtonComponent,
    PromoPopupComponent,
    ChatbotFabComponent,
    ChatbotComponent,
    ChatbotHintComponent,
    AiRecommenderComponent,
    RequestQuoteFabComponent,
    AboutUsComponent,
    ContactUsComponent,
    FaqComponent,
    PrivacyPolicyComponent,
    TermsConditionsComponent
  ],
  providers: [TranslationService],
})
export class AppComponent implements OnInit, OnDestroy {
  private renderer = inject(Renderer2);
  private el = inject(ElementRef);
  translationService = inject(TranslationService);
  
  currentPage = signal<PageType>('cover');
  theme = signal<'light' | 'dark'>('dark');
  scrolled = signal(false);
  showBackToTop = signal(false);
  showPromoPopup = signal(false);
  isChatbotOpen = signal(false);
  showChatbotHint = signal(false);

  private unlistenScroll?: () => void;

  direction = computed(() => this.translationService.language() === 'ar' ? 'rtl' : 'ltr');

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    effect(() => {
      if (this.theme() === 'dark') {
        this.renderer.addClass(document.documentElement, 'dark');
      } else {
        this.renderer.removeClass(document.documentElement, 'dark');
      }
    });

    effect(() => {
        this.renderer.setAttribute(document.documentElement, 'lang', this.translationService.language());
        this.renderer.setAttribute(document.documentElement, 'dir', this.direction());
    });
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Check for hash routing (simple implementation)
      const hash = window.location.hash.replace('#/', '');
      if (hash === 'privacy-policy') this.changePage('privacy');
      if (hash === 'terms-conditions') this.changePage('terms');

      this.unlistenScroll = this.renderer.listen('window', 'scroll', () => {
        const scrollY = window.scrollY;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercentage = (scrollY / scrollHeight) * 100;

        this.scrolled.set(scrollY > 10);
        this.showBackToTop.set(scrollY > 200);

        // Show popup only when scrolled more than 50% and not previously closed
        if (scrollPercentage > 50 && sessionStorage.getItem('promoPopupClosed') !== 'true' && !this.showPromoPopup()) {
          this.showPromoPopup.set(true); 
        }
      });

      // Show chatbot hint after a short delay
      setTimeout(() => this.showChatbotHint.set(true), 3000);
      // Automatically hide hint after some time
      setTimeout(() => this.showChatbotHint.set(false), 13000); // 10 seconds visibility
    }
  }

  ngOnDestroy(): void {
    this.unlistenScroll?.();
  }

  toggleTheme(): void {
    this.theme.update(current => current === 'light' ? 'dark' : 'light');
  }

  changePage(page: PageType): void {
    this.currentPage.set(page);
    window.scrollTo(0, 0);
    
    // Update URL for SEO/Sharing (Simple Hash Strategy)
    if (isPlatformBrowser(this.platformId)) {
        let hash = '';
        if (page === 'privacy') hash = '#/privacy-policy';
        else if (page === 'terms') hash = '#/terms-conditions';
        else if (page !== 'cover') hash = `#/${page}`;
        
        if (hash) {
            history.pushState(null, '', hash);
        } else {
            history.pushState(null, '', '/');
        }
    }
  }

  onScrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  onClosePromoPopup(): void {
    this.showPromoPopup.set(false);
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.setItem('promoPopupClosed', 'true');
    }
  }

  toggleChatbot(): void {
    this.isChatbotOpen.update(open => !open);
    this.showChatbotHint.set(false); // Hide hint when chat is toggled
  }

  onCloseChatbotHint(): void {
    this.showChatbotHint.set(false);
  }
}
