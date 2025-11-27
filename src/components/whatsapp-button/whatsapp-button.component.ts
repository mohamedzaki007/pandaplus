import { Component, ChangeDetectionStrategy, input, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-whatsapp-button',
  imports: [CommonModule],
  templateUrl: './whatsapp-button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsAppButtonComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;

  message = input.required<string>();
  buttonText = input<string>();
  
  private readonly whatsAppNumber = '971507143021';

  whatsappUrl = computed(() => {
    const encodedMessage = encodeURIComponent(this.message());
    return `https://wa.me/${this.whatsAppNumber}?text=${encodedMessage}`;
  });
}