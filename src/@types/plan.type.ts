import { TemplateCheckout } from "./template.type";

export interface Plan {
  id: string;
  name: string;
  description?: string;
  features?: { label: string; value: string }[];
  active: boolean;
  value: number;
  discount?: number;
  duration: string;
  is_test: boolean;
  is_recurrent_or_unique: string;
  template_id: string;
  photos?: string[];
  template: TemplateCheckout;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
