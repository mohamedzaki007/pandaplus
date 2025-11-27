import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-faq',
  imports: [CommonModule],
  templateUrl: './faq.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;

  openAccordion = signal<number | null>(0); // Open the first question by default

  toggleAccordion(index: number): void {
    this.openAccordion.update(current => current === index ? null : index);
  }
}