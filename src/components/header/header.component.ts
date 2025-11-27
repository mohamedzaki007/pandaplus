import { Component, ChangeDetectionStrategy, output, input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

type Page = 'cover' | 'web' | 'marketing' | 'about' | 'contact';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  translationService = inject(TranslationService);
  
  pageChange = output<Page>();
  themeToggle = output<void>();

  currentPage = input.required<Page>();
  currentTheme = input.required<'light' | 'dark'>();
  isScrolled = input(false);

  isMobileMenuOpen = signal(false);
  
  t = this.translationService.translations;

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(open => !open);
  }

  onPageChange(page: Page): void {
    this.pageChange.emit(page);
    this.isMobileMenuOpen.set(false);
  }

  onThemeToggle(): void {
    this.themeToggle.emit();
  }

  onLanguageToggle(): void {
    this.translationService.toggleLanguage();
  }
}