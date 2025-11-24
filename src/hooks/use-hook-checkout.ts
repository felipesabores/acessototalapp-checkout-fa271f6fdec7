import { Affiliate } from "@/@types/affiliate.type";
import { Support } from "@/@types/template.type";
import { create } from "zustand";

export interface Product {
  id: string;
  name: string;
  desc: string;
  price: number;
  image: string;
}
// Definindo a store com persistência
interface useStoreCheckoutProps {
  isRenew: boolean;
  afilliate?: Affiliate;
  support: Support;
  products: Product[];
  logo: string;
  banner: string;
  title: string;
  description: string;
  isFree?: boolean;
  setData: (data: {
    isRenew?: boolean;
    afilliate?: Affiliate;
    support?: Support;
    logo?: string;
    banner?: string;
    title?: string;
    description?: string;
    products?: Product[];
    isFree?: boolean;
  }) => void;
}

const useStoreCheckout = create<useStoreCheckoutProps>((set) => ({
  isRenew: false,
  logo: "",
  support: {} as Support,
  banner: "",
  products: [],
  title: "",
  description: "",
  setData: (data) => set((state) => Object.assign({}, state, data)),
}));

interface useInfoCheckoutProps {
  name: string;
  email: string;
  phone: string;
  otp: string;
  cpf: string;
  typePay: string;
  titularName?: string;
  numberCart?: string;
  duePay?: string;
  cvv?: string;
  zip?: string;
  number?: string;
  confirmOtp: boolean;
  validationOtp: boolean;
  setData: (data: {
    name?: string;
    email?: string;
    phone?: string;
    cpf?: string;
    otp?: string;
    typePay?: string;
    titularName?: string;
    numberCart?: string;
    duePay?: string;
    cvv?: string;
    zip?: string;
    number?: string;
    confirmOtp?: boolean;
    validationOtp?: boolean;
  }) => void;
}
export const useInfoCheckout = create<useInfoCheckoutProps>((set) => ({
  name: "",
  email: "",
  phone: "",
  cpf: "",
  otp: "",
  typePay: "pix",
  titularName: "",
  numberCart: "",
  duePay: "",
  cvv: "",
  zip: "",
  number: "",
  confirmOtp: false,
  validationOtp: false,
  setData: (data) => set((state) => Object.assign({}, state, data)),
}));

export default useStoreCheckout;
