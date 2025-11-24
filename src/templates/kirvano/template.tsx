"use client";

import React from "react";
import TemplateKirvano from ".";
import { mockCheckout } from "@/@mocks/checkout";
import { CheckoutData } from "@/@types/checkoutData.type";

const TemplateTest = ({ gatewayToUse }: { gatewayToUse: string | null }) => {
  const [queryParams, setQueryParams] = React.useState<Partial<CheckoutData>>({
    support: {
      id: "1",
      email: "teste@teste.com",
      name: "Teste",
      phone: "1234567890",
    },
    title: "Teste",
    description: "Teste",
    banner: "https://teste.com",
    accept_type_client: [],
    model_payment_type: [
      { id: "1", label: "Credit Card", value: "creditCard" },
    ],
    products: [
      {
        id: "1",
        name: "Teste",
        desc: "Teste",
        price: 100,
        image: "https://teste.com",
      },
    ],
    affiliate: {
      id: "1",
      name: "Teste",
      error: false,
    },
  });
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      // Acessa os query params diretamente da URL
      const queryParam = new URLSearchParams(window.location.search);

      // Pegue o valor do parâmetro 'preview'
      const logo = queryParam.get("logo");
      const title = queryParam.get("title");
      const description = queryParam.get("description");
      const banner = queryParam.get("banner");
      const acceptedPaymentTypes = queryParam.get("acceptedPaymentTypes")
        ? JSON.parse(queryParam.get("acceptedPaymentTypes") as string)
        : [];
      const acceptedDocumentType = queryParam.get("acceptedDocumentType");
      const support = queryParam.get("support");
      const affiliate = queryParam.get("affiliate");
      const products = queryParam.get("products");

      setQueryParams((state) => ({
        ...state,
        logo: logo ?? undefined,
        banner: banner ?? undefined,
        title: title ?? undefined,
        description: description ?? undefined,
        accept_type_client:
          acceptedDocumentType === "cpf"
            ? [{ id: "1", label: "CPF", value: "cpf" }]
            : acceptedDocumentType === "cpf_cnpj"
            ? [
                { id: "1", label: "CPF", value: "cpf" },
                { id: "2", label: "CNPJ", value: "cnpj" },
              ]
            : [],
        model_payment_type: acceptedPaymentTypes.map((item: any, k: any) => ({
          id: k,
          label: item,
          value: item,
        })),
        support: support ? JSON.parse(support) : undefined,
        affiliate: affiliate ? JSON.parse(affiliate) : undefined,
      }));
      setLoading(false);
    }
  }, []);

  return (
    <TemplateKirvano
      data={[]}
      checkoutData={queryParams as CheckoutData}
      gatewayToUse={gatewayToUse}
    />
  );
};

export default TemplateTest;
