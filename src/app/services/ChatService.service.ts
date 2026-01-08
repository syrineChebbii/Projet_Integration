import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

export interface ChatMessage {
  id?: number;
  content: string;
  sender: 'user' | 'assistant';
  timestamp?: Date;
  conversationId?: number;
}

export interface ChatResponse {
  response: string;
  conversationId: number;
  timestamp: Date;
  conversationHistory: ChatMessage[];
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private apiUrl = 'http://localhost:8081/api/chat/send';
  private conversationId: number | null = null;
  private messages: ChatMessage[] = [];

  constructor(private http: HttpClient) {
    this.loadFromStorage();
  }

  sendMessage(message: string): Observable<ChatResponse> {
    const request = {
      message: message,
      conversationId: this.conversationId,
      history: this.getHistoryForApi()
    };

    return this.http.post<ChatResponse>(this.apiUrl, request).pipe(
      tap(response => {
        this.conversationId = response.conversationId;

        // Ajouter le message utilisateur s'il n'est pas déjà dans l'historique
        if (!this.messages.some(m => m.content === message && m.sender === 'user')) {
          this.messages.push({
            content: message,
            sender: 'user',
            timestamp: new Date(),
            conversationId: response.conversationId
          });
        }

        // Ajouter la réponse de l'assistant
        this.messages.push({
          content: response.response,
          sender: 'assistant',
          timestamp: response.timestamp,
          conversationId: response.conversationId
        });

        this.saveToStorage();
      }),
      catchError(error => {
        console.error('Erreur lors de l\'envoi du message:', error);
        const fallbackResponse: ChatResponse = {
          response: this.getFallbackResponse(message),
          conversationId: this.conversationId || 1,
          timestamp: new Date(),
          conversationHistory: this.messages
        };
        return of(fallbackResponse);
      })
    );
  }

  private getHistoryForApi(): Array<{role: string, content: string}> {
    return this.messages.slice(-10).map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'assistant',
      content: msg.content
    }));
  }

  getMessages(): ChatMessage[] {
    return this.messages;
  }

  clearConversation(): void {
    this.messages = [];
    this.conversationId = null;
    localStorage.removeItem('chat_conversation');
    localStorage.removeItem('chat_messages');
  }

  private saveToStorage(): void {
    localStorage.setItem('chat_conversation', JSON.stringify(this.conversationId));
    localStorage.setItem('chat_messages', JSON.stringify(this.messages));
  }

  private loadFromStorage(): void {
    const savedConversation = localStorage.getItem('chat_conversation');
    const savedMessages = localStorage.getItem('chat_messages');

    if (savedConversation) {
      this.conversationId = JSON.parse(savedConversation);
    }

    if (savedMessages) {
      this.messages = JSON.parse(savedMessages).map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      }));
    }
  }

  private getFallbackResponse(userMessage: string): string {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('bonjour') || lowerMessage.includes('salut') || lowerMessage.includes('hello')) {
      return 'Bonjour ! Je suis TravelMate, votre assistant de voyage. Comment puis-je vous aider aujourd\'hui ?';
    }
    else if (lowerMessage.includes('france') || lowerMessage.includes('paris')) {
      return 'La France est magnifique ! Paris pour la culture, la Côte d\'Azur pour les plages, la Provence pour les paysages.';
    }
    else if (lowerMessage.includes('japon') || lowerMessage.includes('tokyo')) {
      return 'Le Japon est fascinant ! Tokyo (moderne), Kyoto (traditionnel), Osaka (gastronomie). Le printemps est idéal pour les cerisiers.';
    }
    else if (lowerMessage.includes('budget') || lowerMessage.includes('pas cher') || lowerMessage.includes('économ')) {
      return 'Pour voyager avec un budget limité : Portugal, Grèce, Thaïlande, Vietnam. Astuces : hors saison, hébergements locaux.';
    }
    else if (lowerMessage.includes('été') || lowerMessage.includes('vacances d\'été')) {
      return 'L\'été est parfait pour : la Grèce, l\'Italie, l\'Espagne, la Croatie ou la Turquie. Pensez à réserver tôt !';
    }
    else if (lowerMessage.includes('hiver') || lowerMessage.includes('ski') || lowerMessage.includes('neige')) {
      return 'Pour l\'hiver : les Alpes (France, Suisse, Autriche), le Canada, le Japon pour le ski, ou les Maldives pour le soleil.';
    }
    else if (lowerMessage.includes('vol') || lowerMessage.includes('avion')) {
      return 'Pour trouver les meilleurs vols, utilisez notre formulaire de recherche en haut de page. Je peux vous conseiller sur les destinations !';
    }
    else if (lowerMessage.includes('hotel') || lowerMessage.includes('hébergement')) {
      return 'Pour les hôtels, consultez notre section hébergement. Je peux vous recommander des destinations avec de bonnes options hôtelières.';
    }
    else {
      return 'Je suis désolé, je rencontre des difficultés techniques. Veuillez réessayer ou consultez notre formulaire de recherche pour vos besoins de voyage.';
    }
  }

  getWelcomeMessage(): string {
    return 'Bonjour ! Je suis TravelMate 🌍✈️, votre assistant de voyage intelligent. Je peux vous aider avec :\n\n• Suggestions de destinations\n• Conseils sur les périodes de voyage\n• Informations sur les visas\n• Recommandations d\'hébergement\n• Astuces pour économiser\n\nComment puis-je vous aider aujourd\'hui ?';
  }
}
