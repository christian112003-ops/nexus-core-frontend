import { Injectable, signal, computed, inject } from '@angular/core';
import { Rule, CreateRuleRequest, UpdateRuleRequest } from '../models/rule.models';
import { RuleApiService } from '../services/rule-api.service';
import { firstValueFrom } from 'rxjs';

export interface RulesState {
  rules: Rule[];
  isLoading: boolean;
  error: string | null;
}

/**
 * Enterprise Pattern: Signal State Management
 * Separates data fetching (RuleApiService) from State holding.
 * Smart components only read from this Store and dispatch actions to it.
 */
@Injectable({ providedIn: 'root' })
export class RulesStore {
  private readonly api = inject(RuleApiService);

  // ─── Internal State ───────────────────────────────────────────────────────
  private readonly _state = signal<RulesState>({
    rules: [],
    isLoading: false,
    error: null
  });

  // ─── Selectors (Read-only Signals) ────────────────────────────────────────
  readonly rules = computed(() => this._state().rules);
  readonly isLoading = computed(() => this._state().isLoading);
  readonly error = computed(() => this._state().error);

  // ─── Actions ──────────────────────────────────────────────────────────────
  async loadAll(): Promise<void> {
    this._state.update(s => ({ ...s, isLoading: true, error: null }));
    try {
      const rules = await firstValueFrom(this.api.getAllRules());
      this._state.update(s => ({ ...s, rules, isLoading: false }));
    } catch (e: any) {
      this._state.update(s => ({ ...s, isLoading: false, error: e.message }));
    }
  }

  async create(req: CreateRuleRequest): Promise<void> {
    this._state.update(s => ({ ...s, isLoading: true, error: null }));
    try {
      const newRule = await firstValueFrom(this.api.createRule(req));
      this._state.update(s => ({
        ...s,
        rules: [...s.rules, newRule],
        isLoading: false
      }));
    } catch (e: any) {
      this._state.update(s => ({ ...s, isLoading: false, error: e.message }));
      throw e;
    }
  }

  async toggleEnabled(id: string, currentlyEnabled: boolean): Promise<void> {
    // Optimistic update
    this._state.update(s => ({
      ...s,
      rules: s.rules.map(r => r.id === id ? { ...r, enabled: !currentlyEnabled } : r)
    }));

    try {
      if (currentlyEnabled) {
        await firstValueFrom(this.api.disableRule(id));
      } else {
        await firstValueFrom(this.api.enableRule(id));
      }
    } catch (e: any) {
      // Revert optimistic update
      this._state.update(s => ({
        ...s,
        rules: s.rules.map(r => r.id === id ? { ...r, enabled: currentlyEnabled } : r),
        error: `Failed to toggle rule: ${e.message}`
      }));
    }
  }

  async delete(id: string): Promise<void> {
    const previousRules = this._state().rules;
    // Optimistic update
    this._state.update(s => ({
      ...s,
      rules: s.rules.filter(r => r.id !== id)
    }));

    try {
      await firstValueFrom(this.api.deleteRule(id));
    } catch (e: any) {
      // Revert
      this._state.update(s => ({
        ...s,
        rules: previousRules,
        error: `Failed to delete rule: ${e.message}`
      }));
    }
  }
}
