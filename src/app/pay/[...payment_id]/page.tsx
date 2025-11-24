import { CheckoutData } from "@/@types/checkoutData.type";
import TemplateKirvano from "@/templates/kirvano";
import NotFoundPage from "@/templates/kirvano/pages/notFound";
import axios from "axios";
import { cookies } from "next/headers";
import React, { Suspense, use } from "react";

const API = axios.create({
  baseURL: process.env.API_URL,
  headers: { "x-api-key": process.env.API_KEY_SECRET },
});

const PaymentPage = async (props: {
  params: Promise<{ payment_id: string }>;
}) => {
  const params = await props.params;

  const mercadoPagoResponse = await API.get<{ status: boolean }>(
    `/gateway-status/mercado_pago`
  );
  const mercadoPagoStatus = mercadoPagoResponse.data.status;

  const appsnappayResponse = await API.get<{ status: boolean }>(
    `/gateway-status/appsnappay`
  );
  const appsnappayStatus = appsnappayResponse.data.status;

  const res = await API.post(`/invoice/checkout/${params.payment_id[0]}`).catch(
    () => ({ data: { notFound: true } })
  );
  const getImagePath = (path?: string) =>
    path ? `${process.env.API_URL}/${path.replaceAll(/\\/g, "/")}` : "";

  if (res.data.notFound) {
    const support = await API.get(`/template/checkouts/`);
    const checkoutData: CheckoutData = {
      logo: getImagePath(support.data[0].logo),
      support:
        typeof support.data[0].support === "string"
          ? JSON.parse(support.data[0].support)
          : support.data[0].support,
      title: support.data[0].posPayment.title,
      description: support.data[0].posPayment.description ?? "",
      accept_type_client: support.data[0].accept_type_client,
      model_payment_type: support.data[0].model_payment_type,
      banner: getImagePath(support.data[0].banner),
      products: [],
      affiliate: {
        id: "",
        name: "",
        error: false,
      },
    };
    return <NotFoundPage checkoutData={checkoutData} />;
  }
  const product = res.data;
  const price = (product as any).value;
  const discount =
    (product.product.plan ?? product.product.product).discount ?? 0;
  const finalPrice = discount > 0 ? price - (price * discount) / 100 : price;

  const prodOfClient = product.product;
  const productOrPlan = prodOfClient.product ?? prodOfClient.plan;
  const client = product.client;
  const checkoutData: CheckoutData = {
    logo: getImagePath(productOrPlan.template.logo),
    support:
      typeof productOrPlan.template.support === "string"
        ? JSON.parse(productOrPlan.template.support)
        : productOrPlan.template.support,
    title: productOrPlan.template.posPayment.title,
    description: productOrPlan.template.posPayment.description ?? "",
    banner: getImagePath(productOrPlan.template.banner),
    accept_type_client: productOrPlan.template.accept_type_client,
    model_payment_type: productOrPlan.template.model_payment_type,
    products: [
      {
        id: productOrPlan.id,
        name: productOrPlan.name,
        desc: productOrPlan.description ?? "",
        price: finalPrice,
        image: getImagePath(productOrPlan.photos?.[0]),
      },
    ],
    affiliate: {
      id: product.affiliate?.id,
      name: product.affiliate?.name,
      error: false,
    },
  };

  const clientData = {
    name: client.name,
    email: client.email,
    phone: client.phone,
  };

  return (
    <TemplateKirvano
      data={[]}
      checkoutData={checkoutData}
      payment={{
        base64: res.data.base64,
        copy_paste_pix: res.data.copy_paste_pix,
        type: res.data.infoPay.method_payment,
        status: res.data.status,
        motive: res.data.motive,
      }}
      clientData={clientData}
      invoice={params.payment_id[0]}
      gatewayToUse={
        mercadoPagoStatus
          ? "mercado_pago"
          : appsnappayStatus
          ? "appsnappay"
          : null
      }
    />
  );
};

export default PaymentPage;
