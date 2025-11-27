import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';
import { WhatsAppButtonComponent } from '../whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'app-web-services',
  imports: [CommonModule, WhatsAppButtonComponent],
  templateUrl: './web-services.component.html',
  styleUrls: ['./web-services.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WebServicesComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;
}