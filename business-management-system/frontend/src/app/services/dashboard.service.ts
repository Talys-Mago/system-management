import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DashboardMetrics } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:8080/api/dashboard';

  constructor(private http: HttpClient) {}

  getMonthlyMetrics(): Observable<DashboardMetrics> {
    return this.http.get<DashboardMetrics>(`${this.apiUrl}/monthly`);
  }

  getMetrics(startDate: string, endDate: string): Observable<DashboardMetrics> {
    return this.http.get<DashboardMetrics>(
      `${this.apiUrl}/metrics?startDate=${startDate}&endDate=${endDate}`
    );
  }
}
