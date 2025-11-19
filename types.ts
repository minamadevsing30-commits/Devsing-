export interface TeamMember {
  id: number;
  name: string;
  level: number;
  status: 'active' | 'pending';
  avatar?: string;
}

export interface SignupFormState {
  name: string;
  phone: string;
  ref: string;
}

export interface StatMetric {
  label: string;
  value: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}