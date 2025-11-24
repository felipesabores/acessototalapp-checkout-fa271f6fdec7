import { Affiliate } from "@/@types/affiliate.type";
import { CheckoutData } from "@/@types/checkoutData.type";
import { Plan } from "@/@types/plan.type";
import { Product } from "@/@types/product.type";
import TemplateKirvano from "@/templates/kirvano";
import axios from "axios";
import { cookies } from "next/headers";

const API = axios.create({
  baseURL: process.env.API_URL,
  headers: { "x-api-key": process.env.API_KEY_SECRET },
});

const CheckoutPage = async (props: { params: Promise<{ data: string[] }> }) => {
  const { data } = await props.params;
  const config = {
    headers: { "x-api-key": process.env.API_KEY_SECRET },
  };

  const dataProduct = await axios
    .get<Plan>(`/plan/${data[0]}`, {
      baseURL: process.env.API_URL,
      headers: { "x-api-key": process.env.API_KEY_SECRET },
    })
    .then(
      (response) =>
        ({ ...response.data, error: false } as Plan & {
          error: boolean;
        })
    )
    .catch((err) => {
      console.log(err.response.data);
      return { error: true } as Plan & { error: boolean };
    });
  let checkoutData: CheckoutData = {
    logo: `${process.env.API_URL}/${dataProduct.template.logo.replaceAll(
      /\\/g,
      "/"
    )}`,
    title: dataProduct.template.posPayment.title,
    description: dataProduct.template.posPayment.description ?? "",
    banner: `${process.env.API_URL}/${dataProduct.template.banner.replaceAll(
      /\\/g,
      "/"
    )}`,
    support: dataProduct.template.support,
    accept_type_client: dataProduct.template.accept_type_client,
    model_payment_type: dataProduct.template.model_payment_type,
    products: [
      {
        id: dataProduct.id,
        name: dataProduct.name,
        desc: dataProduct.description ?? "",
        price: 0,
        image:
          dataProduct.photos && dataProduct.photos.length > 0
            ? `${process.env.API_URL}/${dataProduct.photos[0].replaceAll(
                /\\/g,
                "/"
              )}`
            : "",
      },
    ],
    affiliate: {
      id: "",
      name: "",
      error: false,
    },
  };
  const cookiesData = await cookies();

  if (cookiesData.get("afilliate") || data.length === 2) {
    const affiliate = await axios
      .get<Affiliate>(
        `/user-afilliate/checkout/${
          cookiesData.get("afilliate")?.value ?? data[1]
        }`,
        {
          baseURL: process.env.API_URL,
          headers: { "x-api-key": process.env.API_KEY_SECRET },
        }
      )
      .then(
        (response) =>
          ({ ...response.data, error: false } as Affiliate & {
            error: boolean;
          })
      )
      .catch((err) => {
        console.log(err);
        return { error: true } as Affiliate & { error: boolean };
      });
    if (!affiliate.error) {
      checkoutData.affiliate = affiliate;
    }
  }
  const mercadoPagoResponse = await API.get<{ status: boolean }>(
    `/gateway-status/mercado_pago`,
    config
  );
  const mercadoPagoStatus = mercadoPagoResponse.data.status;

  const appsnappayResponse = await API.get<{ status: boolean }>(
    `/gateway-status/appsnappay`,
    config
  );
  const appsnappayStatus = appsnappayResponse.data.status;
  return (
    <TemplateKirvano
      data={data}
      checkoutData={checkoutData}
      free
      gatewayToUse={
        appsnappayStatus
          ? "appsnappay"
          : mercadoPagoStatus
          ? "mercado_pago"
          : "none"
      }
    />
  );
};
export default CheckoutPage;
