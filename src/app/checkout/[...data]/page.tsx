import { Affiliate } from "@/@types/affiliate.type";
import { CheckoutData } from "@/@types/checkoutData.type";
import { Plan } from "@/@types/plan.type";
import TemplateKirvano from "@/templates/kirvano";
import axios from "axios";
import { cookies } from "next/headers";
import * as Sentry from "@sentry/nextjs";
const API = axios.create({
  baseURL: process.env.API_URL,
  headers: { "x-api-key": process.env.API_KEY_SECRET },
});

const CheckoutPage = async (props: { params: Promise<{ data: string[] }> }) => {
  try {
    const { data } = await props.params;
    const config = {
      headers: { "x-api-key": process.env.API_KEY_SECRET },
    };
    const plan = (await API.get<Plan>(`/plan/${data[0]}`, config)).data;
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
    const price = plan.value;
    const discount = plan.discount ?? 0;
    const finalPrice = discount > 0 ? price - (price * discount) / 100 : price;

    const getImagePath = (path?: string) =>
      path ? `${process.env.API_URL}/${path.replaceAll(/\\/g, "/")}` : "";

    const checkoutData: CheckoutData = {
      logo: getImagePath(plan.template.logo),
      support: plan.template.support,
      title: plan.template.posPayment.title,
      description: plan.template.posPayment.description ?? "",
      banner: getImagePath(plan.template.banner),
      products: [
        {
          id: plan.id,
          name: plan.name,
          desc: plan.description ?? "",
          price: finalPrice,
          image: getImagePath(plan.photos?.[0]),
        },
      ],
      accept_type_client: plan.template.accept_type_client,
      model_payment_type: plan.template.model_payment_type,
      affiliate: {
        id: "",
        name: "",
        error: false,
      },
    };

    const cookiesData = await cookies();
    const affiliateId = cookiesData.get("afilliate")?.value;

    if (affiliateId) {
      const affiliate = (
        await API.get<Affiliate>(`/user-afilliate/checkout/${affiliateId}`).catch(
          () => ({
            data: null,
          })
        )
      ).data;
      if ((affiliateId || data.length === 2) && affiliate) {
        checkoutData.affiliate = {
          id: affiliate.id,
          name: affiliate.name,
          error: false,
        };
      }
    }

    const gatewayToUse = mercadoPagoStatus
      ? "mercado_pago"
      : appsnappayStatus
      ? "appsnappay"
      : null;

    // Configurar Sentry Replay para esta sessão de checkout
    Sentry.setTag("page", "checkout");
    Sentry.setTag("plan_id", plan.id);
    Sentry.setTag("has_affiliate", !!affiliateId);
    Sentry.setContext("checkout_session", {
      plan_id: plan.id,
      plan_name: plan.name,
      final_price: finalPrice,
      gateway: gatewayToUse,
      affiliate_id: affiliateId,
      template_id: plan.template.id,
    });


    return (
      <TemplateKirvano
        data={data}
        checkoutData={checkoutData}
        gatewayToUse={gatewayToUse}
      />
    );
  } catch (error) {
    Sentry.captureException(error);

    // Re-throw para manter o comportamento original
    throw error;
  }
};

export default CheckoutPage;
