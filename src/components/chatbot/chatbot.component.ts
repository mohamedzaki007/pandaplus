import { Component, ChangeDetectionStrategy, input, output, inject, signal, effect, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';
import { GeminiService } from '../../services/gemini.service';

interface Message {
  author: 'user' | 'bot';
  content: string;
  suggestions?: string[];
}

@Component({
  selector: 'app-chatbot',
  imports: [CommonModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatbotComponent {
  translationService = inject(TranslationService);
  geminiService = inject(GeminiService);
  t = this.translationService.translations;

  isVisible = input.required<boolean>();
  currentPage = input.required<'cover' | 'web' | 'marketing'>();
  closeChat = output<void>();

  @ViewChild('messageContainer') private messageContainer!: ElementRef;

  messages = signal<Message[]>([]);
  userInput = signal('');
  isLoading = signal(false);
  lastMessageFailed = signal(false);
  failedMessageContent = signal<string | null>(null);
  errorMessage = signal('');

  constructor() {
    // Effect to manage chat session (initialization and cleanup)
    effect(() => {
      if (this.isVisible()) {
        // Initialize welcome message when chat becomes visible and is empty.
        // This prevents re-initialization during an active session.
        if (this.messages().length === 0) {
          this.restartConversation();
        }
      } else {
        // When the chat is closed, clear the history.
        // This ensures it re-initializes with the correct language
        // and a fresh state the next time it's opened.
        this.messages.set([]);
      }
    });

    // Auto-scroll effect
    effect(() => {
      // The `messages()` read creates a dependency, so this runs on new messages.
      if (this.messages() && this.isVisible()) {
        setTimeout(() => this.scrollToBottom(), 0);
      }
    });
  }

  onClose(): void {
    this.closeChat.emit();
  }
  
  onFormSubmit(event: Event): void {
    event.preventDefault();
    this.sendMessage();
  }

  async sendMessage(messageText?: string): Promise<void> {
    const userMessage = messageText ?? this.userInput().trim();
    if (!userMessage || this.isLoading()) return;

    // Reset error state on new message attempt
    this.lastMessageFailed.set(false);
    this.failedMessageContent.set(null);
    this.errorMessage.set('');
    
    // Clear suggestions from last bot message and add new user message
    this.messages.update(msgs => {
      if (msgs.length > 0 && msgs[msgs.length - 1].author === 'bot') {
        delete msgs[msgs.length - 1].suggestions;
      }
      // Add user message to chat only if it's a new one from the input field
      if (!messageText) {
         return [...msgs, { author: 'user', content: userMessage }];
      }
      return msgs;
    });

    if (!messageText) {
      this.userInput.set('');
    }
    
    this.isLoading.set(true);

    try {
      const botResponseRaw = await this.geminiService.getBotResponse(userMessage);
      const botResponseHtml = this.formatResponse(botResponseRaw);
      this.messages.update(msgs => [...msgs, { author: 'bot', content: botResponseHtml }]);
    } catch (error: any) {
      console.error('Chatbot error:', error);
      this.lastMessageFailed.set(true);
      this.failedMessageContent.set(userMessage);

      // Set specific error message based on the error type from the service
      switch(error.message) {
        case 'TIMEOUT':
          this.errorMessage.set(this.t().chatbot_error_timeout);
          break;
        case 'API_KEY_ISSUE':
        case 'AI_CONFIG_ERROR':
          this.errorMessage.set(this.t().chatbot_error_apikey);
          break;
        default:
          this.errorMessage.set(this.t().chatbot_error_generic);
          break;
      }
    } finally {
      this.isLoading.set(false);
    }
  }

  async onSuggestionClick(suggestion: string): Promise<void> {
    if (this.isLoading()) return;

    // Add the suggestion as a user message
    this.messages.update(msgs => {
        // Remove suggestions from the previous bot message
        if (msgs.length > 0) {
            delete msgs[msgs.length - 1].suggestions;
        }
        return [...msgs, { author: 'user', content: suggestion }];
    });

    // Let the main sendMessage logic handle the API call
    await this.sendMessage(suggestion);
  }

  retryLastMessage(): void {
    if (this.failedMessageContent()) {
      // The sendMessage function will handle the rest of the logic
      this.sendMessage(this.failedMessageContent()!);
    }
  }

  restartConversation(): void {
    this.geminiService.restartChat();
    
    let suggestions: string[];
    const page = this.currentPage();

    if (page === 'web') {
      suggestions = [
        this.t().chatbot_suggestion_web_starter,
        this.t().chatbot_suggestion_web_ecommerce,
        this.t().chatbot_suggestion_contact,
      ];
    } else if (page === 'marketing') {
      suggestions = [
        this.t().chatbot_suggestion_marketing_seo,
        this.t().chatbot_suggestion_marketing_social,
        this.t().chatbot_suggestion_contact,
      ];
    } else { // 'cover' page
      suggestions = [
        this.t().chatbot_suggestion_web,
        this.t().chatbot_suggestion_marketing,
        this.t().chatbot_suggestion_contact,
      ];
    }

    this.messages.set([
      { 
        author: 'bot', 
        content: this.t().chatbot_welcome,
        suggestions: suggestions
      }
    ]);
    this.lastMessageFailed.set(false);
    this.failedMessageContent.set(null);
    this.errorMessage.set('');
    this.isLoading.set(false);
  }

  private formatResponse(text: string): string {
    // Basic markdown to HTML converter
    return text
      // IMPORTANT: Links must be first to avoid conflicts with other markdown.
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-brand-purple dark:text-brand-blue underline hover:opacity-80">$1</a>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
      .replace(/\*(.*?)\*/g, '<em>$1</em>')       // Italic
      .replace(/`([^`]+)`/g, '<code class="bg-gray-300 dark:bg-gray-600 rounded px-1 py-0.5">$1</code>') // Inline code
      .replace(/^- (.*$)/gm, '<span class="flex"><span class="mr-2">•</span><span>$1</span></span>') // List items
      .replace(/\n/g, '<br>'); // Newlines
  }

  private scrollToBottom(): void {
    try {
      if (this.messageContainer) {
        this.messageContainer.nativeElement.scrollTop = this.messageContainer.nativeElement.scrollHeight;
      }
    } catch (err) {
      console.error('Could not scroll to bottom:', err);
    }
  }
}