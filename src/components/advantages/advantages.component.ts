import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-advantages',
  imports: [CommonModule],
  templateUrl: './advantages.component.html',
  styleUrls: ['./advantages.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdvantagesComponent {
  translationService = inject(TranslationService);
  t = this.translationService.translations;
  
  direction = computed(() => this.translationService.language() === 'ar' ? 'rtl' : 'ltr');
}