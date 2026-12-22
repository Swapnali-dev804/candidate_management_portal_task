import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from './api.config';

export interface Skill { id: number; name: string; }
export interface Candidate {
  id: number; firstName: string; lastName: string; email: string; phone: string;
  experience: number; currentCompany?: string | null;
  status: 'ACTIVE' | 'INACTIVE' | 'SHORTLISTED' | 'REJECTED'; skills: Skill[];
}
export interface CandidatePage {
  success: boolean; data: Candidate[];
  pagination: { totalItems: number; totalPages: number; currentPage: number; pageSize: number };
}
export interface CandidatePayload {
  firstName: string; lastName: string; email: string; phone: string;
  experience: number; currentCompany?: string | null;
  status: Candidate['status']; skillIds: number[];
}
@Injectable({ providedIn: 'root' })
export class CandidateService {
  constructor(private http: HttpClient) {}
  getCandidates(filters: { page: number; limit: number; search?: string; status?: string }): Observable<CandidatePage> {
    let params = new HttpParams().set('page', filters.page).set('limit', filters.limit);
    if (filters.search) params = params.set('search', filters.search);
    if (filters.status) params = params.set('status', filters.status);
    return this.http.get<CandidatePage>(`${API_URL}/candidates`, { params });
  }
  getById(id: number): Observable<{ success: boolean; data: Candidate }> {
    return this.http.get<{ success: boolean; data: Candidate }>(`${API_URL}/candidates/${id}`);
  }
  create(payload: CandidatePayload) { return this.http.post(`${API_URL}/candidates`, payload); }
  update(id: number, payload: CandidatePayload) { return this.http.put(`${API_URL}/candidates/${id}`, payload); }
  delete(id: number) { return this.http.delete(`${API_URL}/candidates/${id}`); }
}
