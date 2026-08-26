import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { KnowledgeApiService } from '../../services/knowledge-api.service';

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

@Component({
  selector: 'app-chat-interface',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-interface.component.html',
  styleUrls: ['./chat-interface.component.css']
})
export class ChatInterfaceComponent implements OnInit {
  messages: ChatMessage[] = [];
  currentQuestion = '';
  isLoading = false;
  showWelcome = true;

  constructor(private knowledgeApiService: KnowledgeApiService) {}

  ngOnInit(): void {
    this.loadChatHistory();
  }

  loadChatHistory(): void {
    this.knowledgeApiService.getChatHistory().subscribe({
      next: (history) => {
        this.messages = history.map((msg: any) => ({
          id: msg.id || this.generateId(),
          type: msg.type,
          content: msg.content,
          timestamp: new Date(msg.timestamp)
        }));
        this.showWelcome = this.messages.length === 0;
      },
      error: (error) => {
        console.error('Error loading chat history:', error);
        this.showWelcome = true;
      }
    });
  }

  sendMessage(): void {
    if (!this.currentQuestion.trim() || this.isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: this.generateId(),
      type: 'user',
      content: this.currentQuestion,
      timestamp: new Date()
    };

    this.messages.push(userMessage);
    this.showWelcome = false;
    this.isLoading = true;
    const questionText = this.currentQuestion;
    this.currentQuestion = '';

    this.knowledgeApiService.askQuestion(questionText).subscribe({
      next: (response) => {
        const assistantMessage: ChatMessage = {
          id: this.generateId(),
          type: 'assistant',
          content: response.answer || response.content || 'I apologize, but I couldn\'t generate a response.',
          timestamp: new Date()
        };
        this.messages.push(assistantMessage);
        this.isLoading = false;
      },
      error: (error) => {
        const errorMessage: ChatMessage = {
          id: this.generateId(),
          type: 'assistant',
          content: 'I apologize, but I encountered an error processing your question. Please try again.',
          timestamp: new Date()
        };
        this.messages.push(errorMessage);
        this.isLoading = false;
      }
    });
  }

  clearChat(): void {
    if (confirm('Are you sure you want to clear the chat history?')) {
      this.knowledgeApiService.clearChatHistory().subscribe({
        next: () => {
          this.messages = [];
          this.showWelcome = true;
        },
        error: (error) => {
          console.error('Error clearing chat history:', error);
        }
      });
    }
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
}
