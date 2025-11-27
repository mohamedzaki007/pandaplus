import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';
import { WhatsAppButtonComponent } from '../whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-marketing-services',
  imports: [CommonModule, WhatsAppButtonComponent],
  templateUrl: './marketing-services.component.html',
  styleUrls: ['./marketing-services.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MarketingServicesComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;
}