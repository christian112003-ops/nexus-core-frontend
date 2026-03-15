import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Rule, CreateRuleRequest, UpdateRuleRequest } from '../models/rule.models';

@Injectable({ providedIn: 'root' })
export class RuleApiService {
  private readonly apiUrl = 'http://localhost:8080/api/rules';
  private readonly http = inject(HttpClient);

  getAllRules(): Observable<Rule[]> {
    return this.http.get<Rule[]>(this.apiUrl);
  }

  getRule(id: string): Observable<Rule> {
    return this.http.get<Rule>(`${this.apiUrl}/${id}`);
  }

  createRule(req: CreateRuleRequest): Observable<Rule> {
    return this.http.post<Rule>(this.apiUrl, req);
  }

  updateRule(id: string, req: UpdateRuleRequest): Observable<Rule> {
    return this.http.put<Rule>(`${this.apiUrl}/${id}`, req);
  }

  enableRule(id: string): Observable<Rule> {
    return this.http.patch<Rule>(`${this.apiUrl}/${id}/enable`, {});
  }

  disableRule(id: string): Observable<Rule> {
    return this.http.patch<Rule>(`${this.apiUrl}/${id}/disable`, {});
  }

  deleteRule(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
