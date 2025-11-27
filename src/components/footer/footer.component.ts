import { Component, ChangeDetectionStrategy, inject, output, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

type Page = 'cover' | 'web' | 'marketing' | 'about' | 'contact' | 'privacy' | 'terms';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;
  pageChange = output<Page>();
  currentTheme = input<'light' | 'dark'>('dark'); // Default to dark

  onNavigate(page: Page): void {
    this.pageChange.emit(page);
  }
}
