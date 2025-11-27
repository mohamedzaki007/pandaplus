import { Component, ChangeDetectionStrategy, input, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';
import { WhatsAppButtonComponent } from '../whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-promo-popup',
  imports: [CommonModule, WhatsAppButtonComponent],
  templateUrl: './promo-popup.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PromoPopupComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;

  isVisible = input.required<boolean>();
  closePopup = output<void>();

  onClose(): void {
    this.closePopup.emit();
  }
}