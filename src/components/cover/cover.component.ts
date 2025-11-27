import { Component, ChangeDetectionStrategy, inject, output, AfterViewInit, ElementRef, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';
import { PromoBannerComponent } from '../promo-banner/promo-banner.component';

@Component({
  selector: 'app-cover',
  imports: [CommonModule, PromoBannerComponent],
  templateUrl: './cover.component.html',
  styleUrls: ['./cover.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoverComponent implements AfterViewInit {
  translationService = inject(TranslationService);
  t = this.translationService.translations;
  private renderer = inject(Renderer2);
  private el = inject(ElementRef);

  pageChange = output<'web' | 'marketing'>();

  ngAfterViewInit() {
    if (typeof window !== 'undefined') {
      this.renderer.listen(this.el.nativeElement, 'mousemove', (e: MouseEvent) => {
        const cards = this.el.nativeElement.querySelectorAll('.spotlight-card');
        cards.forEach((card: HTMLElement) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty('--mouse-x', `${x}px`);
          card.style.setProperty('--mouse-y', `${y}px`);
        });
      });
    }
  }

  onGetStarted(): void {
    this.pageChange.emit('web');
  }

  onViewMarketing(): void {
    this.pageChange.emit('marketing');
  }
}