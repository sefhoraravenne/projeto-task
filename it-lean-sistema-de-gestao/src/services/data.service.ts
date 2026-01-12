import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class DataService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  // Using an absolute path for the API URL to avoid CORS issues during development.
  // If your backend runs on a different port, update this URL.
  private apiBaseUrl = 'http://localhost:3000';

  private getJsonHeaders(): HttpHeaders {
    return new HttpHeaders({ 'Content-Type': 'application/json' });
  }

  getData(entity: string): Promise<any[]> {
    return firstValueFrom(
      this.http.get<any>(`${this.apiBaseUrl}/${entity}`)
        .pipe(map(response => response.data))
    );
  }

  getItem(entity: string, id: number): Promise<any> {
    return firstValueFrom(
      this.http.get<any>(`${this.apiBaseUrl}/${entity}/${id}`)
        .pipe(map(response => response.data))
    );
  }

  addItem(entity: string, item: any): Promise<any> {
    const { id, ...payload } = item; // Backend will assign ID
    return firstValueFrom(
      this.http.post<any>(`${this.apiBaseUrl}/${entity}`, payload, { headers: this.getJsonHeaders() })
        .pipe(map(response => response.data))
    );
  }

  updateItem(entity: string, updatedItem: any): Promise<any> {
    const { id, ...payload } = updatedItem; // Destructure to remove id from payload
    const url = `${this.apiBaseUrl}/${entity}/${id}`;
    
    // According to backend controllers:
    // Users -> PUT
    // Tasks -> PATCH
    const method = entity === 'users' ? 'put' : 'patch';

    return firstValueFrom(
      this.http[method]<any>(url, payload, { headers: this.getJsonHeaders() }) // Send only payload
        .pipe(map(response => response.data))
    );
  }

  deleteItem(entity: string, id: number): Promise<void> {
    // The response for a DELETE request is often empty, so we expect `void`.
    // The interceptor wraps it, but we can expect the data to be null.
    return firstValueFrom(this.http.delete<void>(`${this.apiBaseUrl}/${entity}/${id}`));
  }

  uploadAvatar(userId: number, file: File): Promise<any> {
    const formData = new FormData();
    formData.append('file', file, file.name);
    
    // No 'Content-Type' header needed for FormData, the browser sets it correctly with the boundary.
    return firstValueFrom(
      this.http.post<any>(`${this.apiBaseUrl}/upload/${userId}/avatar`, formData)
    );
  }
}