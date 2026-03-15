import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { Rule } from '../../../core/models/rule.models';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-rule-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass],
  template: `
    <article class="rule-card" [ngClass]="{ 'disabled': !rule().enabled }">
      <header class="card-header">
        <div class="header-main">
          <h3 class="rule-name">{{ rule().name }}</h3>
          <span class="badge" [ngClass]="rule().enabled ? 'badge-success' : 'badge-neutral'">
            {{ rule().enabled ? 'ACTIVE' : 'DISABLED' }}
          </span>
        </div>
        <div class="actions">
          <button class="icon-button" (click)="toggle.emit(rule())" [title]="rule().enabled ? 'Deshabilitar' : 'Habilitar'">
            {{ rule().enabled ? '⏸' : '▶' }}
          </button>
          <button class="icon-button danger" (click)="delete.emit(rule())" title="Eliminar">🗑</button>
        </div>
      </header>

      <div class="card-body">
        <div class="property-row">
          <span class="label">Event:</span>
          <code class="value event-type">{{ rule().eventType }}</code>
        </div>
        
        <div class="property-row">
          <span class="label">Priority:</span>
          <span class="value">{{ rule().priority }}</span>
        </div>

        <div class="section-title">Conditions ({{ rule().conditions.length }})</div>
        <div class="pill-list">
          @for (cond of rule().conditions; track $index) {
            <span class="pill condition-pill">
              {{ cond.field }} <b>{{ cond.operator }}</b> {{ cond.value }}
            </span>
          } @empty {
            <span class="text-muted text-sm">No conditions (Always matches)</span>
          }
        </div>

        <div class="section-title">Actions ({{ rule().actions.length }})</div>
        <div class="pill-list">
          @for (act of rule().actions; track $index) {
            <span class="pill action-pill">
              {{ act.type }}
            </span>
          } @empty {
            <span class="text-muted text-sm">No actions specified</span>
          }
        </div>
      </div>
    </article>
  `,
  styles: [`
    @import '../../../../styles/abstracts/tokens';
    @import '../../../../styles/abstracts/mixins';

    .rule-card {
      @include glass-panel;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      transition: transform var(--transition-fast), border-color var(--transition-fast);

      &:hover {
        border-color: var(--accent-primary);
        transform: translateY(-2px);
      }

      &.disabled {
        opacity: 0.6;
        &:hover { border-color: var(--border-strong); transform: none; }
      }
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;

      .header-main {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .rule-name {
        font-size: var(--font-size-lg);
        margin: 0;
      }
    }

    .badge {
      font-size: 10px;
      font-weight: 700;
      padding: 4px 8px;
      border-radius: 12px;
      letter-spacing: 0.5px;

      &-success {
        background: var(--accent-success-dim);
        color: var(--accent-success);
        border: 1px solid rgba(16, 185, 129, 0.3);
      }

      &-neutral {
        background: var(--bg-elevated);
        color: var(--text-secondary);
        border: 1px solid var(--border-strong);
      }
    }

    .actions {
      display: flex;
      gap: 8px;
    }

    .icon-button {
      background: var(--bg-elevated);
      border: 1px solid var(--border-strong);
      color: var(--text-secondary);
      border-radius: var(--radius-sm);
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all var(--transition-fast);

      &:hover {
        background: var(--border-strong);
        color: var(--text-primary);
      }

      &.danger:hover {
        background: var(--accent-danger-dim);
        color: var(--accent-danger);
        border-color: rgba(239, 68, 68, 0.3);
      }
    }

    .card-body {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .property-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: var(--font-size-sm);

      .label {
        color: var(--text-secondary);
      }

      .value {
        color: var(--text-primary);
      }

      .event-type {
        font-family: var(--font-family-mono);
        color: var(--accent-info);
        background: var(--accent-info-dim);
        padding: 2px 6px;
        border-radius: 4px;
      }
    }

    .section-title {
      font-size: var(--font-size-xs);
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-muted);
      margin-top: 4px;
    }

    .pill-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .pill {
      font-size: 11px;
      padding: 4px 10px;
      border-radius: 16px;
      font-family: var(--font-family-mono);
      
      &.condition-pill {
        background: var(--bg-elevated);
        border: 1px solid var(--border-strong);
        color: var(--text-secondary);
        
        b { color: var(--accent-primary); }
      }

      &.action-pill {
        background: rgba(139, 92, 246, 0.15); // Violet
        border: 1px solid rgba(139, 92, 246, 0.3);
        color: #c4b5fd;
      }
    }
    
    .text-sm { font-size: var(--font-size-sm); }
    .text-muted { color: var(--text-muted); }
  `]
})
export class RuleCardComponent {
  // Signal inputs (Angular 17+)
  rule = input.required<Rule>();
  
  // Outputs
  toggle = output<Rule>();
  delete = output<Rule>();
}
