import { Component, ChangeDetectionStrategy, input, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-chatbot-hint',
  imports: [CommonModule],
  templateUrl: './chatbot-hint.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatbotHintComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;

  isVisible = input.required<boolean>();
  closeHint = output<void>();

  onClose(): void {
    this.closeHint.emit();
  }
}