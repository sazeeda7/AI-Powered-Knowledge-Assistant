import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class KnowledgeApiService {
  private apiUrl = 'http://localhost:8080/api'; // Base URL for Spring Boot backend

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json'
    });
  }

  // Document upload API
  uploadDocument(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    
    return this.http.post(`${this.apiUrl}/documents/upload`, formData);
  }

  // Get all documents
  getDocuments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/documents`);
  }

  // Delete document
  deleteDocument(documentId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/documents/${documentId}`);
  }

  // Ask question API
  askQuestion(question: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/chat/ask`, { question });
  }

  // Get chat history
  getChatHistory(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/chat/history`);
  }

  // Clear chat history
  clearChatHistory(): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/chat/history`);
  }

  // Test backend connection
  testConnection(): Observable<any> {
    return this.http.get(`${this.apiUrl}/health`, { observe: 'response' });
  }
}
