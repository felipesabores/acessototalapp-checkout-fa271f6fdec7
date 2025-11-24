export interface Support {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface TemplateCheckout {
  id: string;
  name: string;
  banner: string;
  logo: string;
  support: Support;
  active: boolean;
  accept_type_client: {
    id: string,
    label: string,
    value: string
  }[],
  model_payment_type: {
    id: string,
    label: string,
    value: string
  }[],
  discounts: {
    credit: number;
    boleto: number;
    pix: number;
  };
  posPayment: {
    title: string;
    description?: string;
  };
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
