import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from './api.config';
import { Skill } from './candidate.service';

@Injectable({ providedIn: 'root' })
export class SkillService {
  constructor(private http: HttpClient) {}
  getAll(): Observable<{ success: boolean; data: Skill[] }> {
    return this.http.get<{ success: boolean; data: Skill[] }>(`${API_URL}/skills`);
  }
}
