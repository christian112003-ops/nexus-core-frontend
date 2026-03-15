// src/app/core/models/rule.models.ts
export interface RuleCondition {
  field: string;
  operator: 'EQUALS' | 'NOT_EQUALS' | 'CONTAINS' | 'STARTS_WITH' | 'GREATER_THAN' | 'LESS_THAN';
  value: string;
}

export interface RuleAction {
  type: 'AWARD_POINTS' | 'SEND_EMAIL' | 'ALERT_SUPPORT' | 'LOG_ONLY';
  parameters: Record<string, string>;
}

export interface Rule {
  id: string; // UUID
  name: string;
  eventType: string;
  conditions: RuleCondition[];
  actions: RuleAction[];
  enabled: boolean;
  priority: number;
}

// DTOs for Create/Update
export type CreateRuleRequest = Omit<Rule, 'id' | 'enabled'>;
export type UpdateRuleRequest = Omit<Rule, 'id'>;
