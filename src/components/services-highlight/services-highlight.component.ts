import { Component, ChangeDetectionStrategy, inject, output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-services-highlight',
  imports: [CommonModule],
  templateUrl: './services-highlight.component.html',
  styleUrls: ['./services-highlight.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesHighlightComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;

  navigate = output<'web' | 'marketing'>();

  direction = computed(() => this.translationService.language() === 'ar' ? 'rtl' : 'ltr');

  navigateTo(page: 'web' | 'marketing'): void {
    this.navigate.emit(page);
  }
}