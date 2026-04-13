import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../services/chat.service';

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css',
  host: {
    '[class.embedded-host]': 'embedded'
  }
})
export class ChatComponent {

  @Input() embedded = false;

  @ViewChild('messagesContainer')
  private messagesContainer?: ElementRef<HTMLDivElement>;

  userMessage = '';
  isLoading = false;
  messages: ChatMessage[] = [
    {
      sender: 'bot',
      text: 'Hi! I am your travel assistant. Ask me about destinations, visas, weather, or trip planning.'
    }
  ];

  constructor(private chatService: ChatService) {}

  onEnter(event: Event): void {
    event.preventDefault();
    this.sendMessage();
  }

  get isSendDisabled(): boolean {
    return !this.userMessage.trim() || this.isLoading;
  }

  selectQuickAction(action: string): void {
    this.userMessage = action;
    this.sendMessage();
  }

  sendMessage() {
    const message = this.userMessage.trim();
    if (!message || this.isLoading) {
      return;
    }

    this.messages.push({ sender: 'user', text: message });
    this.userMessage = '';
    this.isLoading = true;
    this.scrollToBottom();

    this.chatService.getResponse(message).subscribe({
      next: (response) => {
        this.messages.push({
          sender: 'bot',
          text: response || 'I could not generate a response right now.'
        });
        this.isLoading = false;
        this.scrollToBottom();
      },
      error: () => {
        this.messages.push({
          sender: 'bot',
          text: 'Sorry, I am having trouble connecting right now. Please try again in a moment.'
        });
        this.isLoading = false;
        this.scrollToBottom();
      }
    });
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const container = this.messagesContainer?.nativeElement;
      if (!container) {
        return;
      }
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    });
  }
}