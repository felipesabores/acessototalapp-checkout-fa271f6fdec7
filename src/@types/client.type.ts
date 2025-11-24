import { Plan } from "./plan.type";
import { Product } from "./product.type";

export interface InfoPayClient {
  id: string;
  product_client_id: string;
  card_number?: string;
  cvv?: string;
  method_payment: string; // "pix" | "creditCard"
  expiration_date?: string;
  card_holder_name?: string;
  created_at: string;
  updated_at: string;
  // Não tem created_at pois é uma informação confidencial, depois de excluída não tem recuperação
}

export interface HistoryClient {
  id: string;
  product_client_id: string;
  invoice_number: string;
  status: string; // "paid" | "processing" | "pending" | "refunded"
  due_date: string;
  product: ProductClient;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface ProductClient {
  id: string;
  info_pay: InfoPayClient;
  login: string;
  password: string;
  is_plan_or_product: string; // "plan" | "product"
  plan_or_product_id?: string;
  recurrencyDate?: string; // "5D" | "30D"
  active: boolean;
  product?: Product;
  plan?: Plan;
  due_date: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}


export interface Client {
  id: string;
  name: string;
  phone: string;
  otp: string;
  cpf: string;
  email: string;
  active: boolean;
  products: ProductClient[];
  invoices: HistoryClient[];
  addressNumber?: string;
  postalCode?: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
