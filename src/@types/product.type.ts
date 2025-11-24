import { TemplateCheckout } from "./template.type";


export interface Product {
  id: string;
  name: string;
  description?: string;
  quantity: number;
  category_id: string;
  price: number;
  photos?: string[];
  is_test: boolean;
  template: TemplateCheckout;
  discount: number;
  template_id: string;
  active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
