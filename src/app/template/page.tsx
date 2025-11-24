import axios from "axios";
import TemplateTest from "@/templates/kirvano/template";

export const dynamic = "force-dynamic";
const API = axios.create({
  baseURL: process.env.API_URL,
  headers: { "x-api-key": process.env.API_KEY_SECRET },
});


const CheckoutPage = async () => {
  const mercadoPagoResponse = await API.get<{ status: boolean }>(
    `/gateway-status/mercado_pago`
  );
  const mercadoPagoStatus = mercadoPagoResponse.data.status;

  const appsnappayResponse = await API.get<{ status: boolean }>(
    `/gateway-status/appsnappay`
  );
  const appsnappayStatus = appsnappayResponse.data.status;

  return (
    <TemplateTest gatewayToUse={mercadoPagoStatus ? "mercado_pago" : appsnappayStatus ? "appsnappay" : null} />
  );
};

export default CheckoutPage;
