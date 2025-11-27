import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-request-quote-fab',
  imports: [CommonModule],
  templateUrl: './request-quote-fab.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestQuoteFabComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;

  private readonly whatsAppNumber = '971507143021';

  whatsappUrl = computed(() => {
    const encodedMessage = encodeURIComponent(this.t().request_quote_message);
    return `https://wa.me/${this.whatsAppNumber}?text=${encodedMessage}`;
  });
}