import { Component, ChangeDetectionStrategy, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chatbot-fab',
  imports: [CommonModule],
  templateUrl: './chatbot-fab.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatbotFabComponent {
  toggleChat = output<void>();

  onToggleChat(): void {
    this.toggleChat.emit();
  }
}