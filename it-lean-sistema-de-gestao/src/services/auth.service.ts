import { Injectable, signal, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiBaseUrl = 'http://localhost:3000';

  isLoggedIn = signal<boolean>(this.hasToken());
  currentUser = signal<any>(null);

  constructor() {
    // Load user from local storage immediately on startup
    if (this.isLoggedIn() && typeof localStorage !== 'undefined') {
      const user = localStorage.getItem('currentUser');
      if (user) {
        try {
          this.currentUser.set(JSON.parse(user));
        } catch (e) {
          console.error("Failed to parse user from localStorage", e);
          this.logout(); // Corrupted data, logout.
        }
      }
      // Still refresh in the background to get the latest data
      this.refreshCurrentUser();
    }
  }

  private hasToken(): boolean {
    if (typeof localStorage !== 'undefined') {
      return !!localStorage.getItem('authToken');
    }
    return false;
  }

  async refreshCurrentUser() {
    if (typeof localStorage === 'undefined' || !this.isLoggedIn()) return;
    try {
       const token = this.getToken();
       const profileResponse = await firstValueFrom(
            this.http.get<any>(`${this.apiBaseUrl}/auth/profile`, {
              headers: new HttpHeaders({
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              })
            })
          );
      
      const userId = profileResponse.data.userId;
      const userProfileResponse = await firstValueFrom(
        this.http.get<any>(`${this.apiBaseUrl}/users/${userId}`)
      );
      
      const userToStore = userProfileResponse?.data || {};
      localStorage.setItem('currentUser', JSON.stringify(userToStore));
      this.currentUser.set(userToStore);
    } catch (e) {
      console.error("Failed to refresh user data", e);
       // Only logout on authentication errors, not on network failures
      if (e instanceof HttpErrorResponse && (e.status === 401 || e.status === 403)) {
        this.logout();
      }
    }
  }
  
  async register(userData: any): Promise<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return firstValueFrom(
      this.http.post<any>(`${this.apiBaseUrl}/auth/register`, userData, { headers })
    );
  }

  async login(email: string, password: string): Promise<boolean> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    try {
      const response = await firstValueFrom(
        this.http.post<any>(
            `${this.apiBaseUrl}/auth/login`, 
            { email, password },
            { headers }
        )
      );
      
      const responseData = response.data;
      const token = responseData?.access_token;

      if (token) {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('authToken', token);
        }
        this.isLoggedIn.set(true);
        await this.refreshCurrentUser(); // Fetch and set user data
        return true;
      }
      
      console.error('Login successful, but no token found in response.');
      return false;
    } catch (error) {
      console.error('Login request failed with error:', error);
      return false;
    }
  }

  logout(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('authToken');
      localStorage.removeItem('currentUser');
    }
    this.isLoggedIn.set(false);
    this.currentUser.set(null);
  }

  getToken(): string | null {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem('authToken');
    }
    return null;
  }
}