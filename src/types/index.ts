export type TaskStatus = "new" | "in_progress" | "resolved" | "stuck";

export type TaskPriority = "critical" | "high" | "medium" | "low";

export type ImpactMetric = "accounts_receivable" | "accounts_payable";

export type ImpactDirection = "decrease" | "increase";

export type HealthIndex = "fine" | "issues" | "risky";

export interface Task {
  id: string;
  type: string;
  priority: TaskPriority;
  title: string;
  description: string;
  ai_draft: string;
  ai_full_text: string;
  status: TaskStatus;
  date: string;
  impact_metric: ImpactMetric;
  impact_direction: ImpactDirection;
  impact_amount: number;
  ignored?: boolean;
}

export interface UpcomingPayment {
  counterparty: string;
  amount: number;
  due_date: string;
}

export interface DailySnapshot {
  sync_date: string;
  accounts_receivable: number;
  accounts_payable: number;
  upcoming_payments: UpcomingPayment[];
  health_index: HealthIndex;
}
