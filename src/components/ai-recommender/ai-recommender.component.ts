import { Component, ChangeDetectionStrategy, inject, signal, effect, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';
import { GeminiService, ServiceRecommendation } from '../../services/gemini.service';

type RecommenderState = 'loading' | 'success' | 'error';

@Component({
  selector: 'app-ai-recommender',
  imports: [CommonModule],
  templateUrl: './ai-recommender.component.html',
  styleUrls: ['./ai-recommender.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiRecommenderComponent {
  translationService = inject(TranslationService);
  geminiService = inject(GeminiService);
  t = this.translationService.translations;
  navigate = output<'web' | 'marketing'>();

  step = signal<number | RecommenderState>(0);
  answers = signal<{ [key: string]: string }>({});
  recommendation = signal<ServiceRecommendation | null>(null);

  // For loading animation
  progress = signal(0);
  loadingMessage = signal('');
  private intervalId: any;

  constructor() {
    effect((onCleanup) => {
      const currentStep = this.step();
      if (currentStep === 'loading') {
        this.startLoadingSequence();
        onCleanup(() => {
          clearInterval(this.intervalId);
        });
      }
    });
  }

  selectAnswer(key: string, value: string, nextStep: number): void {
    this.answers.update(a => ({ ...a, [key]: value }));
    this.step.set(nextStep);
  }

  async submitAnswers(key: string, value: string): Promise<void> {
    this.answers.update(a => ({ ...a, [key]: value }));
    this.step.set('loading');
    
    try {
      const lang = this.translationService.language();
      const result = await this.geminiService.getServiceRecommendation(this.answers(), lang);
      this.recommendation.set(result);
      // Make loading feel more substantial
      setTimeout(() => {
          this.step.set('success');
      }, 1000);
    } catch (error) {
      console.error('AI Recommender error:', error);
      this.step.set('error');
    }
  }

  startLoadingSequence(): void {
    this.progress.set(0);
    const messages = [
      this.t().ai_recommender_loading_1,
      this.t().ai_recommender_loading_2,
      this.t().ai_recommender_loading_3,
      this.t().ai_recommender_loading_4,
    ];
    let messageIndex = 0;
    this.loadingMessage.set(messages[messageIndex]);

    this.intervalId = setInterval(() => {
      this.progress.update(p => {
        const newProgress = p + 5;
        if (newProgress >= 100) {
          clearInterval(this.intervalId);
          return 100;
        }
        return newProgress;
      });

      if (this.progress() >= (messageIndex + 1) * 25) {
        messageIndex++;
        if (messageIndex < messages.length) {
          this.loadingMessage.set(messages[messageIndex]);
        }
      }
    }, 400); // Adjust speed of progress bar
  }

  reset(): void {
    this.step.set(0);
    this.answers.set({});
    this.recommendation.set(null);
    this.progress.set(0);
  }

  onViewPackage(): void {
    const recommendedService = this.recommendation()?.recommended_package?.toLowerCase() ?? '';
    if (recommendedService.includes('web') || recommendedService.includes('موقع') || recommendedService.includes('starter') || recommendedService.includes('business') || recommendedService.includes('premium') || recommendedService.includes('landing') || recommendedService.includes('الأساسية') || recommendedService.includes('الأعمال') || recommendedService.includes('المميزة') || recommendedService.includes('هبوط')) {
      this.navigate.emit('web');
    } else if (recommendedService.includes('marketing') || recommendedService.includes('design') || recommendedService.includes('video') || recommendedService.includes('تسويق') || recommendedService.includes('تصميم') || recommendedService.includes('فيديو')) {
      this.navigate.emit('marketing');
    }
  }

  getWhatsAppLink(): string {
    const rec = this.recommendation();
    if (!rec) return '';

    const phone = '971507143021';
    const prefix = this.t().ai_recommender_whatsapp_msg_prefix;
    let message = `${prefix}\n\n`;

    // Add User Answers
    const answers = this.answers();
    for (const [key, value] of Object.entries(answers)) {
      const displayKey = key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');
      message += `📌 *${displayKey}*: ${value}\n`;
    }

    // Add AI Recommendation
    message += `\n🤖 *AI Recommendation*: ${rec.recommended_package}\n`;
    message += `📝 *Reasoning*: ${rec.reasoning}\n`;
    
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }
}
