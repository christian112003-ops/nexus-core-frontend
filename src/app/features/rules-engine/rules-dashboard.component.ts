import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { RulesStore } from '../../core/state/rules.store';
import { RuleCardComponent } from '../../shared/components/rule-card/rule-card.component';
import { Rule } from '../../core/models/rule.models';

@Component({
  selector: 'app-rules-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RuleCardComponent],
  template: `
    <header class="page-header">
      <div>
        <h2 class="title">Rules Engine</h2>
        <p class="subtitle">Manage dynamic evaluation rules and actions</p>
      </div>
      <button class="btn btn-primary">＋ Create Rule</button>
    </header>

    @if (store.isLoading()) {
      <div class="loading-state">
        <div class="spinner"></div>
        <p>Loading rules from Nexus-Core...</p>
      </div>
    } @else if (store.error()) {
      <div class="error-state">
        <p>Error: {{ store.error() }}</p>
        <button class="btn" (click)="store.loadAll()">Retry</button>
      </div>
    } @else {
      <div class="rules-grid">
        @for (rule of store.rules(); track rule.id) {
          <app-rule-card 
            [rule]="rule"
            (toggle)="onToggle($event)"
            (delete)="onDelete($event)"
          />
        } @empty {
          <div class="empty-state">
            <p>No rules configured yet.</p>
          </div>
        }
      </div>
    }
  `,
  styles: [`
    @import '../../../styles/abstracts/tokens';

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;

      .title {
        font-size: 32px;
        margin-bottom: 4px;
      }
      .subtitle {
        color: var(--text-secondary);
      }
    }

    .rules-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 24px;
    }

    .btn {
      padding: 10px 20px;
      border-radius: var(--radius-sm);
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-fast);
      border: 1px solid var(--border-strong);
      background: var(--bg-elevated);
      color: var(--text-primary);

      &:hover {
        background: var(--border-strong);
      }

      &-primary {
        background: var(--accent-primary);
        border-color: var(--accent-primary);
        color: white;

        &:hover {
          background: var(--accent-primary-hover);
        }
      }
    }

    .loading-state, .error-state, .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 64px;
      background: var(--bg-surface);
      border: 1px dashed var(--border-strong);
      border-radius: var(--radius-lg);
      gap: 16px;
      color: var(--text-secondary);
    }

    .error-state {
      color: var(--accent-danger);
      border-color: rgba(239, 68, 68, 0.3);
    }

    .spinner {
      width: 24px;
      height: 24px;
      border: 3px solid var(--border-strong);
      border-top-color: var(--accent-primary);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class RulesDashboardComponent implements OnInit {
  // Inject the smart Store
  readonly store = inject(RulesStore);

  ngOnInit() {
    this.store.loadAll();
  }

  onToggle(rule: Rule) {
    this.store.toggleEnabled(rule.id, rule.enabled);
  }

  onDelete(rule: Rule) {
    if (confirm(`Are you sure you want to delete rule "${rule.name}"?`)) {
      this.store.delete(rule.id);
    }
  }
}
