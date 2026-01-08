import { Component, OnInit, ElementRef, ViewChild, AfterViewChecked, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import {ChatMessage, ChatService} from '../../services/ChatService.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  template: `
    <!-- Bouton flottant pour ouvrir le chat -->
    <button
      *ngIf="!isOpen"
      class="chatbot-toggle-btn"
      (click)="toggleChat()"
      [class.minimized]="!isOpen"
      [style.transform]="getButtonTransform()"
    >
      <div class="toggle-btn-content">
        <span class="toggle-icon">{{ isOpen ? '✕' : '💬' }}</span>
        <span *ngIf="hasUnreadMessages" class="unread-badge"></span>
      </div>
      <div class="toggle-tooltip">TravelMate Assistant</div>
    </button>

    <!-- Fenêtre du chat -->
    <div
      class="chatbot-window"
      [class.open]="isOpen"
      [class.minimized]="!isOpen"
      [style.bottom]="position.y + 'px'"
      [style.right]="position.x + 'px'"
    >
      <!-- Header du chat -->
      <div class="chat-header" (mousedown)="startDrag($event)">
        <div class="header-content">
          <div class="chatbot-avatar">
            <div class="avatar-icon">🌍✈️</div>
          </div>
          <div class="chatbot-info">
            <h3 class="chatbot-name">TravelMate</h3>
            <p class="chatbot-status">
              <span class="status-dot" [class.online]="isOnline"></span>
              {{ isOnline ? 'En ligne' : 'Hors ligne' }}
            </p>
          </div>
        </div>
        <div class="header-actions">
          <button class="header-btn" (click)="clearChat()" title="Effacer la conversation">
            <span class="btn-icon">🗑️</span>
          </button>
          <button class="header-btn minimize-btn" (click)="toggleChat()" title="Minimiser">
            <span class="btn-icon">{{ isOpen ? '−' : '+' }}</span>
          </button>
        </div>
      </div>

      <!-- Messages -->
      <div class="chat-messages" #messageContainer>
        <div *ngIf="messages.length === 0" class="welcome-message">
          <div class="welcome-avatar">🌍</div>
          <div class="welcome-content">
            <h3>Bonjour voyageur ! 👋</h3>
            <p>Je suis TravelMate, votre assistant de voyage intelligent. Posez-moi vos questions sur :</p>
            <div class="welcome-tips">
              <span class="tip">✈️ Réservations de vol</span>
              <span class="tip">🏨 Hébergements</span>
              <span class="tip">🗺️ Itinéraires</span>
              <span class="tip">💰 Conseils budget</span>
            </div>
          </div>
        </div>

        <div
          *ngFor="let message of messages"
          class="message"
          [class.user-message]="message.sender === 'user'"
          [class.assistant-message]="message.sender === 'assistant'"
        >
          <div class="message-content">
            <div class="message-sender">
              <span class="sender-icon">
                {{ message.sender === 'user' ? '👤' : '🌍' }}
              </span>
              <span class="sender-name">
                {{ message.sender === 'user' ? 'Vous' : 'TravelMate' }}
              </span>
              <span class="message-time">
                {{ formatTime(message.timestamp) }}
              </span>
            </div>
            <div class="message-text" [innerHTML]="formatMessage(message.content)"></div>
            <div *ngIf="message.sender === 'assistant'" class="message-actions">
              <button class="action-btn" (click)="copyMessage(message.content)">
                <span class="action-icon">📋</span>
                Copier
              </button>
              <button class="action-btn" (click)="suggestRelated(message.content)">
                <span class="action-icon">💡</span>
                En savoir plus
              </button>
            </div>
          </div>
        </div>

        <!-- Typing indicator -->
        <div *ngIf="isTyping" class="typing-indicator">
          <div class="typing-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span class="typing-text">TravelMate écrit...</span>
        </div>
      </div>

      <!-- Suggestions rapides -->
      <div *ngIf="showSuggestions" class="quick-suggestions">
        <div class="suggestions-header">
          <span class="suggestions-title">💡 Suggestions rapides</span>
          <button class="close-suggestions" (click)="showSuggestions = false">✕</button>
        </div>
        <div class="suggestions-grid">
          <button
            *ngFor="let suggestion of quickSuggestions"
            class="suggestion-btn"
            (click)="sendSuggestion(suggestion)"
          >
            {{ suggestion }}
          </button>
        </div>
      </div>

      <!-- Input -->
      <div class="chat-input-area">
        <div class="input-wrapper">
          <textarea
            #messageInput
            [(ngModel)]="userMessage"
            (keydown.enter)="onEnterKey($any($event))"
            placeholder="Posez votre question sur les voyages..."
            rows="1"
            class="chat-input"
            [disabled]="isTyping"
          ></textarea>
          <div class="input-actions">
            <button
              class="send-btn"
              (click)="sendMessage()"
              [disabled]="!userMessage.trim() || isTyping"
              [class.disabled]="!userMessage.trim() || isTyping"
            >
              <span class="send-icon">✈️</span>
              Envoyer
            </button>
            <button
              class="microphone-btn"
              (click)="toggleVoiceInput()"
              [class.listening]="isListening"
            >
              <span class="mic-icon">{{ isListening ? '🎤' : '🎙️' }}</span>
            </button>
          </div>
        </div>
        <div class="input-footer">
          <div class="footer-tips">
            <span class="tip">💡 Essayez : "vol Paris New York"</span>
            <span class="tip">✨ Ou : "hôtel à Tokyo"</span>
          </div>
          <button
            class="suggestions-toggle"
            (click)="showSuggestions = !showSuggestions"
          >
            {{ showSuggestions ? 'Masquer' : 'Afficher' }} suggestions
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Bouton flottant */
    .chatbot-toggle-btn {
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      border: none;
      color: white;
      font-size: 24px;
      cursor: pointer;
      z-index: 9999;
      box-shadow: 0 8px 30px rgba(96, 165, 250, 0.4);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      animation: float 3s ease-in-out infinite;
    }

    .chatbot-toggle-btn:hover {
      transform: scale(1.1) translateY(-5px);
      box-shadow: 0 12px 40px rgba(96, 165, 250, 0.6);
    }

    .chatbot-toggle-btn.minimized {
      animation: pulse 2s infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }

    @keyframes pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(96, 165, 250, 0.7); }
      70% { box-shadow: 0 0 0 10px rgba(96, 165, 250, 0); }
    }

    .toggle-btn-content {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .toggle-icon {
      transition: transform 0.3s ease;
    }

    .unread-badge {
      position: absolute;
      top: -5px;
      right: -5px;
      width: 12px;
      height: 12px;
      background: #ef4444;
      border-radius: 50%;
      border: 2px solid #1e293b;
      animation: pulse-badge 1.5s infinite;
    }

    @keyframes pulse-badge {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.2); }
    }

    .toggle-tooltip {
      position: absolute;
      right: 70px;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(15, 23, 42, 0.95);
      color: white;
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .chatbot-toggle-btn:hover .toggle-tooltip {
      opacity: 1;
    }

    /* Fenêtre du chat */
    .chatbot-window {
      position: fixed;
      bottom: 120px;
      right: 30px;
      width: 380px;
      max-width: calc(100vw - 60px);
      height: 600px;
      max-height: calc(100vh - 180px);
      background: rgba(15, 23, 42, 0.95);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 20px;
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
      z-index: 9998;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      transform-origin: bottom right;
    }

    .chatbot-window.open {
      opacity: 1;
      transform: scale(1);
      pointer-events: all;
    }

    .chatbot-window.minimized {
      opacity: 0;
      transform: scale(0.9);
      pointer-events: none;
    }

    /* Header du chat */
    .chat-header {
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.2), rgba(167, 139, 250, 0.2));
      padding: 16px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      cursor: move;
      user-select: none;
    }

    .header-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .chatbot-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      flex-shrink: 0;
    }

    .avatar-icon {
      animation: bounce 2s infinite;
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }

    .chatbot-info {
      flex: 1;
    }

    .chatbot-name {
      margin: 0;
      font-size: 16px;
      font-weight: 700;
      color: #f8fafc;
    }

    .chatbot-status {
      margin: 4px 0 0 0;
      font-size: 12px;
      color: #94a3b8;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #94a3b8;
    }

    .status-dot.online {
      background: #10b981;
      animation: pulse-green 2s infinite;
    }

    @keyframes pulse-green {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }

    .header-actions {
      display: flex;
      gap: 8px;
    }

    .header-btn {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #cbd5e1;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .header-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      color: white;
      transform: translateY(-2px);
    }

    .minimize-btn {
      background: rgba(255, 255, 255, 0.05);
    }

    .btn-icon {
      font-size: 14px;
    }

    /* Messages */
    .chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      scroll-behavior: smooth;
    }

    .welcome-message {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      padding: 24px;
      text-align: center;
      margin-bottom: 20px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .welcome-avatar {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      margin: 0 auto 16px;
    }

    .welcome-content h3 {
      margin: 0 0 12px 0;
      color: #f8fafc;
      font-size: 18px;
    }

    .welcome-content p {
      margin: 0 0 16px 0;
      color: #94a3b8;
      font-size: 14px;
      line-height: 1.5;
    }

    .welcome-tips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
    }

    .tip {
      background: rgba(96, 165, 250, 0.1);
      color: #60a5fa;
      padding: 6px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
    }

    /* Message styles */
    .message {
      max-width: 85%;
      animation: slideIn 0.3s ease-out;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .user-message {
      align-self: flex-end;
    }

    .assistant-message {
      align-self: flex-start;
    }

    .message-content {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      padding: 12px 16px;
      position: relative;
    }

    .user-message .message-content {
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.2), rgba(167, 139, 250, 0.2));
      border: 1px solid rgba(96, 165, 250, 0.3);
    }

    .assistant-message .message-content {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .message-sender {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .sender-icon {
      font-size: 14px;
    }

    .sender-name {
      font-size: 12px;
      font-weight: 600;
      color: #cbd5e1;
    }

    .message-time {
      font-size: 11px;
      color: #64748b;
      margin-left: auto;
    }

    .message-text {
      color: #f1f5f9;
      line-height: 1.5;
      white-space: pre-wrap;
      word-wrap: break-word;
    }

    .message-text a {
      color: #60a5fa;
      text-decoration: none;
      font-weight: 500;
    }

    .message-text a:hover {
      text-decoration: underline;
    }

    .message-text strong {
      color: #f8fafc;
      font-weight: 600;
    }

    .message-actions {
      display: flex;
      gap: 8px;
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .action-btn {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      padding: 6px 12px;
      color: #cbd5e1;
      font-size: 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s ease;
    }

    .action-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      color: white;
      transform: translateY(-1px);
    }

    .action-icon {
      font-size: 11px;
    }

    /* Typing indicator */
    .typing-indicator {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      align-self: flex-start;
      max-width: 85%;
    }

    .typing-dots {
      display: flex;
      gap: 4px;
    }

    .typing-dots span {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #60a5fa;
      animation: typing 1.4s infinite ease-in-out;
    }

    .typing-dots span:nth-child(1) { animation-delay: -0.32s; }
    .typing-dots span:nth-child(2) { animation-delay: -0.16s; }

    @keyframes typing {
      0%, 80%, 100% { transform: scale(0); opacity: 0.5; }
      40% { transform: scale(1); opacity: 1; }
    }

    .typing-text {
      color: #94a3b8;
      font-size: 14px;
    }

    /* Suggestions rapides */
    .quick-suggestions {
      background: rgba(255, 255, 255, 0.05);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding: 16px;
    }

    .suggestions-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    .suggestions-title {
      color: #cbd5e1;
      font-size: 14px;
      font-weight: 600;
    }

    .close-suggestions {
      background: none;
      border: none;
      color: #94a3b8;
      cursor: pointer;
      font-size: 12px;
      padding: 4px;
    }

    .close-suggestions:hover {
      color: white;
    }

    .suggestions-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .suggestion-btn {
      background: rgba(96, 165, 250, 0.1);
      border: 1px solid rgba(96, 165, 250, 0.2);
      border-radius: 12px;
      padding: 10px 12px;
      color: #60a5fa;
      font-size: 12px;
      cursor: pointer;
      text-align: left;
      transition: all 0.2s ease;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .suggestion-btn:hover {
      background: rgba(96, 165, 250, 0.2);
      transform: translateY(-2px);
    }

    /* Input area */
    .chat-input-area {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding: 16px;
      background: rgba(255, 255, 255, 0.05);
    }

    .input-wrapper {
      display: flex;
      gap: 12px;
      margin-bottom: 12px;
    }

    .chat-input {
      flex: 1;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      padding: 12px 16px;
      color: white;
      font-size: 14px;
      resize: none;
      min-height: 44px;
      max-height: 120px;
      font-family: inherit;
    }

    .chat-input:focus {
      outline: none;
      border-color: rgba(96, 165, 250, 0.6);
      box-shadow: 0 0 0 2px rgba(96, 165, 250, 0.1);
    }

    .chat-input::placeholder {
      color: #94a3b8;
    }

    .chat-input:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .input-actions {
      display: flex;
      gap: 8px;
    }

    .send-btn {
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      border: none;
      border-radius: 12px;
      padding: 0 20px;
      color: white;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s ease;
      white-space: nowrap;
    }

    .send-btn:hover:not(.disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(96, 165, 250, 0.4);
    }

    .send-btn.disabled {
      background: #475569;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .send-icon {
      font-size: 14px;
    }

    .microphone-btn {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      width: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #cbd5e1;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .microphone-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      color: white;
    }

    .microphone-btn.listening {
      background: rgba(239, 68, 68, 0.2);
      border-color: rgba(239, 68, 68, 0.3);
      color: #fca5a5;
      animation: pulse-red 1.5s infinite;
    }

    @keyframes pulse-red {
      0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
      70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
    }

    .mic-icon {
      font-size: 16px;
    }

    .input-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .footer-tips {
      display: flex;
      gap: 12px;
    }

    .footer-tips .tip {
      background: transparent;
      color: #94a3b8;
      font-size: 11px;
      padding: 0;
    }

    .suggestions-toggle {
      background: none;
      border: none;
      color: #60a5fa;
      font-size: 12px;
      cursor: pointer;
      text-decoration: underline;
    }

    .suggestions-toggle:hover {
      color: #93c5fd;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .chatbot-window {
        width: calc(100vw - 40px);
        right: 20px;
        bottom: 100px;
        height: 70vh;
      }

      .chatbot-toggle-btn {
        bottom: 20px;
        right: 20px;
      }

      .suggestions-grid {
        grid-template-columns: 1fr;
      }

      .footer-tips {
        flex-direction: column;
        gap: 4px;
      }
    }

    @media (max-width: 480px) {
      .chatbot-window {
        width: calc(100vw - 20px);
        right: 10px;
        border-radius: 16px;
      }

      .chatbot-toggle-btn {
        bottom: 15px;
        right: 15px;
        width: 50px;
        height: 50px;
        font-size: 20px;
      }
    }
  `]
})
export class ChatbotComponent implements OnInit, AfterViewChecked {
  @ViewChild('messageInput') messageInput!: ElementRef<HTMLTextAreaElement>;
  @ViewChild('messageContainer') messageContainer!: ElementRef<HTMLDivElement>;

  isOpen = false;
  userMessage = '';
  messages: ChatMessage[] = [];
  isTyping = false;
  showSuggestions = true;
  isOnline = true;
  isListening = false;
  hasUnreadMessages = false;
  position = { x: 30, y: 120 };
  isDragging = false;
  dragOffset = { x: 0, y: 0 };

  quickSuggestions = [
    'Quelles sont les meilleures destinations pour cet été ?',
    'Comment trouver des vols pas chers ?',
    'Quels documents pour voyager aux USA ?',
    'Meilleurs hôtels à Paris ?',
    'Conseils pour voyage avec enfants',
    'Itinéraire 7 jours en Italie',
    'Climat et saisons en Thaïlande',
    'Assurances voyage recommandées'
  ];

  constructor(private chatService: ChatService) {}

  ngOnInit() {
    this.messages = this.chatService.getMessages();

    // Auto-ouvrir si nouveau visiteur
    const hasVisited = localStorage.getItem('has_visited_chat');
    if (!hasVisited) {
      setTimeout(() => {
        this.toggleChat();
        localStorage.setItem('has_visited_chat', 'true');
      }, 3000);
    }
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.hasUnreadMessages = false;
      setTimeout(() => {
        this.messageInput.nativeElement.focus();
      }, 300);
    }
  }

  sendMessage() {
    const message = this.userMessage.trim();
    if (!message || this.isTyping) return;

    this.userMessage = '';
    this.isTyping = true;
    this.adjustTextareaHeight();

    this.chatService.sendMessage(message).subscribe({
      next: (response) => {
        this.messages = this.chatService.getMessages();
        this.isTyping = false;
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.isTyping = false;
      }
    });
  }

  sendSuggestion(suggestion: string) {
    this.userMessage = suggestion;
    this.sendMessage();
  }

  onEnterKey(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  clearChat() {
    if (confirm('Voulez-vous vraiment effacer toute la conversation ?')) {
      this.chatService.clearConversation();
      this.messages = [];
    }
  }

  copyMessage(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      // Optionnel: Afficher un message de confirmation
      console.log('Message copié');
    });
  }

  suggestRelated(content: string) {
    const relatedQuestions = [
      'En savoir plus sur cette destination',
      'Quels sont les prix moyens ?',
      'Y a-t-il des restrictions ?',
      'Meilleure période pour y aller ?'
    ];

    const randomQuestion = relatedQuestions[Math.floor(Math.random() * relatedQuestions.length)];
    this.userMessage = randomQuestion;
    this.sendMessage();
  }

  toggleVoiceInput() {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('La reconnaissance vocale n\'est pas supportée par votre navigateur.');
      return;
    }

    this.isListening = !this.isListening;

    if (this.isListening) {
      this.startVoiceRecognition();
    }
  }

  private startVoiceRecognition() {
    // À implémenter avec l'API Web Speech
    console.log('Démarrage reconnaissance vocale');

    // Simulation pour le moment
    setTimeout(() => {
      this.isListening = false;
      this.userMessage = 'Je recherche un vol pour Paris la semaine prochaine';
      this.sendMessage();
    }, 2000);
  }

  formatTime(date: Date | undefined): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatMessage(content: string): string {
    // Mettre en forme certains patterns
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>')
      .replace(/👉/g, '➡️')
      .replace(/✅/g, '✓');
  }

  private scrollToBottom() {
    if (this.messageContainer) {
      const container = this.messageContainer.nativeElement;
      container.scrollTop = container.scrollHeight;
    }
  }

  private adjustTextareaHeight() {
    setTimeout(() => {
      const textarea = this.messageInput.nativeElement;
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    });
  }

  startDrag(event: MouseEvent) {
    this.isDragging = true;
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.dragOffset.x = event.clientX - rect.left;
    this.dragOffset.y = event.clientY - rect.top;
    event.preventDefault();
  }

  @HostListener('document:mousemove', ['$event'])
  onDrag(event: MouseEvent) {
    if (!this.isDragging) return;

    this.position.x = Math.max(10, Math.min(window.innerWidth - 400, event.clientX - this.dragOffset.x));
    this.position.y = Math.max(10, Math.min(window.innerHeight - 400, event.clientY - this.dragOffset.y));
  }

  @HostListener('document:mouseup')
  stopDrag() {
    this.isDragging = false;
  }

  getButtonTransform(): string {
    if (this.isOpen) return 'rotate(45deg)';
    return '';
  }
}
