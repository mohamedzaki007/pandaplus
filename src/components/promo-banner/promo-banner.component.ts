import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-promo-banner',
  imports: [CommonModule],
  templateUrl: './promo-banner.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PromoBannerComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;
}