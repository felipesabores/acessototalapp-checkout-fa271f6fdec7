import { Affiliate } from "@/@types/affiliate.type";
import { CheckoutData } from "@/@types/checkoutData.type";
import { Client } from "@/@types/client.type";
import { Plan } from "@/@types/plan.type";
import TemplateKirvano from "@/templates/kirvano";
import axios from "axios";
import { cookies } from "next/headers";

const API = axios.create({
  baseURL: process.env.API_URL,
  headers: { "x-api-key": process.env.API_KEY_SECRET },
});

const CheckoutPage = async (props: { params: Promise<{ data: string[] }> }) => {
  const { data } = await props.params;
  const [productId, clientId] = data;

  const config = {
    headers: { "x-api-key": process.env.API_KEY_SECRET },
  };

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

  // Buscar produto (primeiro como produto, depois como plano)
  let dataProduct = (await API.get<Plan>(`/plan/${productId}`)).data;

  const gatewayToUse = mercadoPagoStatus
    ? "mercado_pago"
    : appsnappayStatus
    ? "appsnappay"
    : null;

  // Buscar cliente
  const client = (await API.get<Client>(`/client/${clientId}`)).data;

  // Calcular preço final
  const basePrice = (dataProduct as any).price ?? (dataProduct as any).value;
  const discount = (dataProduct.discount ?? 0) / 100;
  const finalPrice = discount > 0 ? basePrice * (1 - discount) : basePrice;

  // Montar dados do checkout
  const formatUrl = (path: string) =>
    `${process.env.API_URL}/${path.replaceAll(/\\/g, "/")}`;

  const clientData = {
    name: client.name,
    email: client.email,
    phone: client.phone,
  };

  const checkoutData: Partial<CheckoutData> = {
    activeStep: 2,
    isRenew: true,
    support: dataProduct.template.support,
    logo: formatUrl(dataProduct.template.logo),
    title: dataProduct.template.posPayment.title,
    description: dataProduct.template.posPayment.description ?? "",
    banner: formatUrl(dataProduct.template.banner),
    accept_type_client: dataProduct.template.accept_type_client,
    model_payment_type: dataProduct.template.model_payment_type,
    products: [
      {
        id: dataProduct.id,
        name: dataProduct.name,
        desc: dataProduct.description ?? "",
        price: finalPrice,
        image:
          Array.isArray(dataProduct.photos) && dataProduct.photos.length > 0
            ? formatUrl(dataProduct.photos[0])
            : "",
      },
    ],
  };

  // Verificar afiliado
  const cookiesData = await cookies();
  const affiliateId = cookiesData.get("afilliate")?.value;
  if (affiliateId) {
    const affiliate = (
      await API.get<Affiliate>(`/user-afilliate/checkout/${affiliateId}`).catch(
        (err) => ({
          data: null,
        })
      )
    ).data;
    if (affiliate) {
      checkoutData.affiliate = {
        id: affiliate.id,
        name: affiliate.name,
        error: false,
      };
    }
  }

  // Renderizar página de checkout
  return (
    <TemplateKirvano
      data={data}
      checkoutData={checkoutData as CheckoutData}
      clientData={clientData}
      gatewayToUse={gatewayToUse}
    />
  );
};

export default CheckoutPage;
