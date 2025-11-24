import { Support } from "./template.type";

export interface CheckoutData {
  activeStep?: number;
  isRenew?: boolean;
  name?: string;
  email?: string;
  phone?: string;
  logo: string;
  title: string;
  description: string;
  support: Support;
  banner: string;
  accept_type_client: {
    id: string,
    label: string,
    value: string
  }[],
  model_payment_type: {
    id: string,
    label: string,
    value: string
  }[]
  products: {
    id: string;
    name: string;
    desc: string;
    price: number;
    image: string;
  }[];
  affiliate: {
    id: string,
    name: string,
    error: boolean
  }
}
