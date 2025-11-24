"use client";
import React, { useEffect, useState, useCallback, useMemo } from "react";
import Swal from "sweetalert2";
import AlertMessageHeader from "@/templates/kirvano/alert";
import Banner from "@/templates/kirvano/banner";
import Logo from "@/templates/kirvano/logo";
import PersonalDataSection, {
  PersonalDataExistSection,
} from "@/templates/kirvano/sections/personalData";
import PaymentData from "@/templates/kirvano/sections/paymentData";
import CartHistorySection from "@/templates/kirvano/sections/cartHistory";
import Footer from "@/templates/kirvano/footer";
import { CheckoutData } from "@/@types/checkoutData.type";
import useStoreCheckout, { useInfoCheckout } from "@/hooks/use-hook-checkout";
import { getCookie, setCookie, deleteCookie} from "cookies-next/client";
import { create } from "@/app/setCookies";
import { redirect } from "next/navigation";
import axios, { isAxiosError } from "axios";
import checkCPF from "@/utils/checkCPF";
import PayPage from "./pages/pay";
import ReceivedTestPage from "./pages/receivedTest";
import NotificationKirvano from "./notification";
import ReceivedPaymentPage from "./pages/receivedPay";
import { DangerAlert } from "./error";
import formatPhoneNumber from "@/utils/formatPhone";
import { MetaPixelLead, MetaPixelSuccessPayment } from "@/components/MetaPixel";
import { MetaPixelCheckout } from "@/components/MetaPixel";

// Tipos para melhor organização
type PaymentStatus = "PENDING" | "RECEIVED" | "FAILED" | "OVERDUE";
type PaymentType = "pix" | "cart" | "boleto";

interface PaymentData {
  base64?: string;
  copy_paste_pix?: string;
  type: PaymentType;
  status: PaymentStatus;
  motive: string;
}

interface ClientData {
  name: string;
  email: string;
  phone: string;
}

interface TemplateKirvanoProps {
  data: string[];
  free?: boolean;
  checkoutData: CheckoutData;
  payment?: PaymentData;
  clientData?: ClientData;
  invoice?: string;
  gatewayToUse: string | null;
}

const TemplateKirvano: React.FC<TemplateKirvanoProps> = ({
  data,
  checkoutData,
  clientData,
  free,
  payment,
  invoice,
  gatewayToUse,
}) => {
  const redirectPage = `https://acessototal.net/${free ? 'home-teste' : 'home-vendas'}`;
  // Estados principais
  const [loading, setLoading] = useState(true);
  const [loadingPay, setLoadingPay] = useState(false);
  const [receivedTest, setReceivedTest] = useState(false);
  const [mp, setMp] = useState<any>(null);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus | null>(
    null
  );

  // Hooks
  const { setData, afilliate } = useStoreCheckout();
  const form = useInfoCheckout();

  // Memoização de valores calculados
  const totalPrice = useMemo(
    () =>
      checkoutData.products.reduce((sum, product) => sum + product.price, 0),
    [checkoutData.products]
  );

  const cartItems = useMemo(
    () =>
      checkoutData.products.map((item) => ({
        image: item.image,
        title: item.name,
        value: item.price,
      })),
    [checkoutData.products]
  );

  // Inicialização do componente
  useEffect(() => {
    const initializeComponent = () => {
      const afilliate = getCookie("afilliate");
      if (!afilliate && data.length > 1) {
        create(data[1]);
        setCookie("afilliate", data[1], {
          maxAge: 15 * 24 * 60 * 60 * 1000, // 15 dias
        });
        if (redirectPage && !clientData) {
          redirect(redirectPage);
        }
      }

      setData({ afilliate: checkoutData.affiliate });
      setLoading(false);
    };

    initializeComponent();
  }, [data, free, clientData, checkoutData.affiliate, setData]);

  // Inicialização do Mercado Pago
  useEffect(() => {
    if (typeof window !== "undefined" && gatewayToUse === "mercado_pago") {
      const loadMercadoPago = () => {
        const mpScript = document.createElement("script");
        mpScript.src = "https://sdk.mercadopago.com/js/v2";
        mpScript.onload = () => {
          // @ts-ignore
          const mp = new window.MercadoPago(
            process.env.NEXT_PUBLIC_MP_PUBLIC_KEY,
            { locale: "pt-BR" }
          );
          setMp(mp);
        };
        document.body.appendChild(mpScript);
      };

      loadMercadoPago();
    }
  }, []);

  // Validação de campos
  const validateForm = useCallback((formData: any, isClientData: boolean) => {
    const errors: string[] = [];

    if (!formData.name?.trim()) {
      errors.push("Nome é obrigatório");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.push("Email inválido");
    }

    if (!isClientData && !/^\d{11}$/.test(formData.phone)) {
      errors.push("Telefone deve conter exatamente 11 dígitos");
    }

    if (!isClientData && (!formData.otp || !formData.otp.trim())) {
      errors.push("Código OTP é obrigatório");
    }

    if (!checkCPF(formData.cpf) && !isClientData) {
      errors.push("CPF inválido");
    }

    // Validações específicas para cartão
    if (formData.typePay === "cart") {
      if (gatewayToUse === "appsnappay") {
        if (!formData.zip) {
          errors.push("CEP é obrigatório");
        } else if (formData.zip.length !== 8) {
          errors.push("CEP inválido (deve conter 8 dígitos)");
        }

        if (!formData.number) {
          errors.push("Número da casa é obrigatório");
        } else if (formData.number.length < 1) {
          errors.push(
            "Número da casa inválido (deve conter pelo menos 1 dígito)"
          );
        }
      }
      if (
        !formData.numberCart ||
        !/^\d{16}$/.test(formData.numberCart.replace(/\D/g, ""))
      ) {
        errors.push("Número do cartão inválido (deve conter 16 dígitos)");
      }

      if (!formData.titularName?.trim()) {
        errors.push("Nome do titular do cartão é obrigatório");
      }

      if (!formData.cvv || !/^\d{3,4}$/.test(formData.cvv.replace(/\D/g, ""))) {
        errors.push("CVV inválido (3 ou 4 dígitos)");
      }

      if (
        !formData.duePay ||
        !/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.duePay)
      ) {
        errors.push("Data de vencimento inválida (formato MM/AA)");
      } else {
        const [month, year] = formData.duePay.split("/").map(Number);
        const now = new Date();
        const currentMonth = now.getMonth() + 1;
        const currentYear = Number(now.getFullYear().toString().slice(-2));

        if (
          year < currentYear ||
          (year === currentYear && month < currentMonth)
        ) {
          errors.push("Data de vencimento expirada");
        }
      }
    }

    return errors;
  }, []);

  // Criação de token do cartão
  const createCardToken = useCallback(
    async (cardData: any) => {
      if (!mp) {
        throw new Error("Mercado Pago não foi inicializado");
      }

      const result = await mp.createCardToken(cardData);
      if (result.error) {
        throw new Error(result.error.message);
      }

      return result.id;
    },
    [mp]
  );

  // Detecção da bandeira do cartão
  const detectCardBrandLocal = useCallback((cardNumber: string) => {
    const cleanNumber = cardNumber.replace(/\D/g, "").trim();

    const patterns = {
      jcb: /^(?:2131|1800|35)[0-9]{0,}$/,
      amex: /^3[47][0-9]{0,}$/,
      diners_club: /^3(?:0[0-59]{1}|[689])[0-9]{0,}$/,
      visa: /^4[0-9]{0,}$/,
      master: /^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)[0-9]{0,}$/,
      discover:
        /^(6011|65|64[4-9]|62212[6-9]|6221[3-9]|622[2-8]|6229[01]|62292[0-5])[0-9]{0,}$/,
      maestro: /^(5[06789]|6)[0-9]{0,}$/,
    };

    for (const [brand, pattern] of Object.entries(patterns)) {
      if (cleanNumber.match(pattern)) {
        if (brand === "maestro" && cleanNumber[0] === "5") {
          return "master";
        }
        return brand;
      }
    }

    return "visa"; // fallback
  }, []);

  // Processamento do formulário
  const finishForm = useCallback(async () => {
    try {
      setLoadingPay(true);

      let formData = { ...form };

      // Usar dados do cliente se disponível
      if (clientData) {
        formData.email = clientData.email;
        formData.phone = clientData.phone;
        formData.name = clientData.name;
      }

      // Validar formulário
      const errors = validateForm(formData, !!clientData);
      if (errors.length > 0) {
        const errorMessage =
          "Por favor, corrija os seguintes erros:<br>" +
          errors.map((error) => `- ${error}`).join("<br>");

        Swal.fire({
          title: "Erro de Validação!",
          html: errorMessage,
          icon: "error",
          confirmButtonText: "OK",
        });
        return;
      }

      // Criar token do cartão se necessário
      const cardData = {
        cardNumber: formData.numberCart?.replace(/\D/g, "").trim(),
        cardholderName: formData.titularName,
        cardExpirationMonth: (formData.duePay as string).split("/")[0],
        cardExpirationYear: (formData.duePay as string).split("/")[1],
        securityCode: formData.cvv,
        identificationType: "CPF",
        identificationNumber: formData.cpf.replace(/\D/g, "").trim(),
      };

      // Enviar requisição de pagamento
      const response = await axios.post(free ? "/api/free" : "/api/checkout", {
        products: checkoutData.products,
        phone: formData.phone,
        email: formData.email,
        name: formData.name,
        cpf: formData.cpf,
        afilliate: afilliate?.id,
        otp: formData.otp,
        typePay: formData.typePay,
        ...(gatewayToUse === "appsnappay" && cardData),
        ...(gatewayToUse === "appsnappay" && {
          zip: formData.zip,
          number: formData.number,
        }),
        ...(gatewayToUse === "mercado_pago" && {
          token: await createCardToken(cardData),
          paymentMethodId: detectCardBrandLocal(formData.numberCart ?? ""),
        }),
      });

      // Processar resposta
      const { status, invoiceUrl, generated } = response.data;

      if (status === "RECEIVED" || generated) {
        setPaymentStatus("RECEIVED");
        setReceivedTest(true);

        // Mostrar mensagem de sucesso baseada no tipo
        if (free) {
          Swal.fire({
            title: "Teste Grátis Obtido!",
            text: "Seu teste grátis foi ativado com sucesso!",
            icon: "success",
            confirmButtonText: "Continuar",
          });
        } else {
          Swal.fire({
            title: "Pagamento Aprovado!",
            text: "Seu pagamento foi processado com sucesso!",
            icon: "success",
            confirmButtonText: "Continuar",
          });
        }
      } else if (
        invoiceUrl &&
        (status === "PENDING" || formData.typePay === "pix")
      ) {
        // Redirecionar para invoiceUrl se for PIX ou status PENDING
        window.location.href = invoiceUrl;
      } else {
        throw new Error("Status de pagamento não reconhecido");
      }
    } catch (err) {
      console.error("Erro no processamento do pagamento:", err);

      if (isAxiosError(err)) {
        const errorMessage =
          err.response?.data?.message || "Erro na comunicação com o servidor";

        Swal.fire({
          title: "Erro no Pagamento!",
          html: errorMessage,
          icon: "error",
          confirmButtonText: "Tentar de novo",
        });

        // Tratamento específico para OTP inválido
        if (errorMessage === "Código OTP inválido") {
          form.setData({ confirmOtp: true, validationOtp: false });
        }
      } else {
        Swal.fire({
          title: "Erro Inesperado!",
          text: "Ocorreu um erro inesperado. Tente novamente.",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    } finally {
      setLoadingPay(false);
    }
  }, [
    form,
    clientData,
    validateForm,
    createCardToken,
    detectCardBrandLocal,
    checkoutData.products,
    afilliate,
    free,
  ]);

  // Renderização da seção de pagamento
  const renderPaymentSection = useCallback(() => {
    // Se já recebeu o pagamento (status RECEIVED)
    if (paymentStatus === "RECEIVED" || receivedTest) {
      if (free) {
        return (
          <ReceivedTestPage
            phone={clientData?.phone || form.phone}
            support={checkoutData.support}
          />
        );
      } else {
        return (
          <ReceivedPaymentPage
            phone={clientData?.phone || form.phone}
            support={checkoutData.support}
          />
        );
      }
    }

    // Se há dados de pagamento
    if (payment) {
      switch (payment.status) {
        case "FAILED":
          return (
            <>
              <DangerAlert
                title="Ocorreu um erro no pagamento!"
                message={`Verifique seu ${
                  payment.motive === "cpf"
                    ? "documento de identificação"
                    : "método de pagamento"
                } e tente novamente. Caso o erro persista contate o suporte no número ${formatPhoneNumber(
                  checkoutData.support?.phone ?? ""
                )}.`}
              />
              {payment.motive === "cpf" && (
                <PersonalDataExistSection
                  name={clientData?.name as string}
                  email={clientData?.email as string}
                  phone={clientData?.phone as string}
                  loading={loading}
                  unlockCpf
                />
              )}
              <PaymentData
                loading={loading}
                price={totalPrice}
                checkoutData={checkoutData}
                gatewayToUse={gatewayToUse as string}
              />
              <CartHistorySection
                loading={loading}
                items={cartItems}
                loadingPay={loadingPay}
                finishForm={finishForm}
                free={free}
              />
            </>
          );

        case "RECEIVED":
          return (
            <ReceivedPaymentPage
              phone={clientData?.phone as string}
              support={checkoutData.support}
            />
          );

        case "PENDING":
          if (
            payment.type === "pix" &&
            payment.base64 !== null &&
            payment.copy_paste_pix !== null
          ) {
            return (
              <>
                <PayPage
                  pay={payment.base64 as string}
                  payCode={payment.copy_paste_pix as string}
                  support={checkoutData.support}
                  phone={clientData?.phone as string}
                  invoice={invoice as string}
                />
              </>
            );
          }
          break;
        case "OVERDUE":
          if (
            payment.type === "pix" &&
            payment.base64 !== null &&
            payment.copy_paste_pix !== null
          ) {
            return (
              <PayPage
                pay={payment.base64 as string}
                payCode={payment.copy_paste_pix as string}
                support={checkoutData.support}
                phone={clientData?.phone as string}
                invoice={invoice as string}
              />
            );
          }
      }
    }

    // Formulário padrão
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          finishForm();
        }}
      >
        {clientData ? (
          <PersonalDataExistSection {...clientData} loading={loading} />
        ) : (
          <PersonalDataSection
            loading={loading}
            confirmOtp={form.confirmOtp}
            setConfirmOtp={(value) => form.setData({ confirmOtp: value })}
            validationOtp={form.validationOtp}
            setValidationOtp={(value) => form.setData({ validationOtp: value })}
          />
        )}

        {!free && (
          <PaymentData
            loading={loading}
            price={totalPrice}
            checkoutData={checkoutData}
            gatewayToUse={gatewayToUse as string}
          />
        )}

        <CartHistorySection
          loading={loading}
          items={cartItems}
          loadingPay={loadingPay}
          finishForm={finishForm}
          free={free}
        />
      </form>
    );
  }, [
    paymentStatus,
    receivedTest,
    payment,
    clientData,
    form.phone,
    checkoutData,
    loading,
    totalPrice,
    cartItems,
    loadingPay,
    finishForm,
    free,
    invoice,
  ]);

  return (
    <div className="t-dPxhBW" data-theme="light">
      <NotificationKirvano product_name={checkoutData.products[0].name} />

      {checkoutData.affiliate &&
        !checkoutData.affiliate.error &&
        checkoutData.affiliate.name && (
          <AlertMessageHeader
            message={
              <>
                Você foi indicado por{" "}
                <strong>{checkoutData.affiliate.name}</strong>!
              </>
            }
          />
        )}

      <div className="Container_container__XyVqB c-jbaGDZ">
        <div className="Row_row__fASh3 Row_justify-center__KwW64">
          <div className="Col_col__YJ9Hr c-CiTWG">
            <div className="c-fCVqhU">
              <Banner src={checkoutData.banner} />
            </div>
            {receivedTest ? <MetaPixelLead /> : (payment?.status === "RECEIVED" || paymentStatus === "RECEIVED") ? <MetaPixelSuccessPayment /> : <MetaPixelCheckout />}
            {renderPaymentSection()}

            <Footer />
            <div className="Visible_visible__yc1hi">
              <div className="c-PJLV c-PJLV-gJbWjs-size-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateKirvano;
