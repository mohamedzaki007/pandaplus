import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-back-to-top-button',
  imports: [CommonModule],
  templateUrl: './back-to-top-button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BackToTopButtonComponent {
  isVisible = input.required<boolean>();
  scrollToTop = output<void>();

  onScrollToTop(): void {
    this.scrollToTop.emit();
  }
}