import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private apiUrl = 'http://localhost:8080/travel/chat';

  constructor(private http: HttpClient) {}

  getResponse(message: string): Observable<string> {
    return this.http.get(this.apiUrl + '?message=' + message, { responseType: 'text' });
  }
}