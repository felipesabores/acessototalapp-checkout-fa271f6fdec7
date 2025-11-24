import { CheckoutData } from "@/@types/checkoutData.type";
import { useInfoCheckout } from "@/hooks/use-hook-checkout";
import { Skeleton } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { withMask } from "use-mask-input";

const moneyFormatter = Intl.NumberFormat("pt-BR", {
  currency: "BRL",
  currencyDisplay: "symbol",
  currencySign: "standard",
  style: "currency",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const PaymentData: React.FC<{
  loading?: boolean;
  price: number;
  checkoutData: CheckoutData;
  gatewayToUse: string;
}> = ({ loading, price, checkoutData, gatewayToUse }) => {
  const {
    typePay,
    cvv,
    duePay,
    titularName,
    numberCart,
    setData,
    zip,
    number,
  } = useInfoCheckout();

  useEffect(() => {
    setData({
      typePay:
        checkoutData.model_payment_type[0].value === "creditCard"
          ? "cart"
          : "pix",
    });
  }, []);

  return (
    <div className="c-PJLV">
      <div className="c-jRPtAX c-jRPtAX-ihihSaP-css">
        <div className="c-kbLTBi">
          <div className="c-bBJlwj">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x={1} y={4} width={22} height={16} rx={2} ry={2} />
              <line x1={1} y1={10} x2={23} y2={10} />
            </svg>
          </div>
          <h3 className="c-dLRSIm">Pagamento</h3>
          <div className="c-holDkA">
            {" "}
            {loading ? (
              <Skeleton
                animation="wave"
                variant="rectangular"
                width={60}
                style={{ borderRadius: "10px" }}
              />
            ) : typePay === "pix" ? (
              "Pix"
            ) : typePay === "cart" ? (
              "Cartão"
            ) : (
              "-"
            )}
          </div>
        </div>
        <div className="c-iztHmR">
          {checkoutData.model_payment_type.find(
            (item) => item.value === "creditCard"
          ) && (
            <div className="c-iEgtoM">
              {loading ? (
                <Skeleton
                  variant="rectangular"
                  style={{ borderRadius: "10px" }}
                  animation="wave"
                  className="c-jmEzPB"
                />
              ) : (
                <button
                  title="Cartão de crédito"
                  type="button"
                  tabIndex={-1}
                  className={`c-jmEzPB ${
                    typePay === "cart" && "c-jmEzPB-eIvzaU-toggle-true"
                  }`}
                  onClick={() => setData({ typePay: "cart" })}
                >
                  <div className="c-LoSYo">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="credit-card"
                    >
                      <rect
                        x="1"
                        y="4"
                        width="22"
                        height="16"
                        rx="2"
                        ry="2"
                      ></rect>
                      <line x1="1" y1="10" x2="23" y2="10"></line>
                    </svg>
                  </div>
                </button>
              )}
            </div>
          )}
          {checkoutData.model_payment_type.find(
            (item) => item.value === "pix"
          ) && (
            <div className="c-iEgtoM">
              {loading ? (
                <Skeleton
                  variant="rectangular"
                  style={{ borderRadius: "10px" }}
                  animation="wave"
                  className="c-jmEzPB"
                />
              ) : (
                <button
                  title="Pix"
                  type="button"
                  tabIndex={-1}
                  className={`c-jmEzPB ${
                    typePay === "pix" && "c-jmEzPB-eIvzaU-toggle-true"
                  }`}
                  onClick={() => setData({ typePay: "pix" })}
                >
                  <div className="c-LoSYo">
                    <img
                      alt="Pix Icon"
                      loading="lazy"
                      width={40}
                      height={14}
                      decoding="async"
                      className="pix"
                      src="/pix.svg"
                    />
                  </div>
                </button>
              )}
            </div>
          )}
        </div>
        <div className="Hidden_hidden__6eSGU Hidden_xs__PVQYq">
          <div className="Visible_visible__yc1hi">
            <div className="c-PJLV c-PJLV-bSjUGY-size-xs" />
          </div>
        </div>

        {typePay === "cart" ? (
          <>
            <div className="Row_row__fASh3">
              <div className="Col_col__YJ9Hr">
                <div className="c-iGxTuJ text-input">
                  <label className="c-bYyLVZ label">Nome do titular</label>
                  <div className="c-hPQFJZ text-input-container">
                    <input
                      placeholder="Digite o nome do titular"
                      name="card.holdername"
                      className="c-hSXWqr"
                      value={titularName}
                      onChange={(event) =>
                        setData({ titularName: event.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="Visible_visible__yc1hi">
              <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
            </div>
            <div className="Row_row__fASh3">
              <div className="Col_col__YJ9Hr">
                <div className="c-iszihY">
                  <div className="c-iGxTuJ text-input">
                    <label className="c-bYyLVZ label">Número do cartão</label>
                    <div className="c-hPQFJZ text-input-container">
                      <input
                        placeholder="Digite o número do seu cartão"
                        inputMode="numeric"
                        name="card.number"
                        className="c-hSXWqr"
                        ref={withMask("9999 9999 9999 9999")}
                        value={numberCart}
                        onChange={(event) =>
                          setData({ numberCart: event.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="c-cseOkB c-ijssOo">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="46"
                      height="32"
                      fill="none"
                      viewBox="0 0 46 32"
                    >
                      <rect
                        fill="#F3F4F8"
                        width="45"
                        height="31"
                        x=".5"
                        y=".5"
                        rx="3.5"
                      />
                      <rect
                        stroke="#B4B4B4"
                        width="45"
                        height="31"
                        x=".5"
                        y=".5"
                        rx="3.5"
                      />
                      <path fill="#B4B4B4" d="M0 6h46v6.571H0z" />
                      <rect
                        fill="#B4B4B4"
                        width="16"
                        height="9"
                        x="26"
                        y="19"
                        rx="1.533"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="Visible_visible__yc1hi">
              <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
            </div>
            <div className="Row_row__fASh3">
              <div className="Col_col__YJ9Hr Col_col-xs-6___goDc Col_col-md-6__Qdn2B">
                <div className="c-iGxTuJ text-input">
                  <label className="c-bYyLVZ label">Vencimento</label>
                  <div className="c-hPQFJZ text-input-container">
                    <input
                      placeholder="MM/AA"
                      inputMode="numeric"
                      name="card.expiration"
                      className="c-hSXWqr"
                      ref={withMask("99/99")}
                      value={duePay}
                      onChange={(event) =>
                        setData({ duePay: event.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="Visible_visible__yc1hi Visible_md__8ExJP">
                  <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
                </div>
              </div>
              <div className="Col_col__YJ9Hr Col_col-xs-6___goDc Col_col-md-6__Qdn2B">
                <div className="c-iGxTuJ text-input">
                  <label className="c-bYyLVZ label">CVV</label>
                  <div className="c-hPQFJZ text-input-container">
                    <input
                      placeholder={"000"}
                      maxLength={4}
                      inputMode="numeric"
                      name="card.cvv"
                      className="c-hSXWqr"
                      value={cvv}
                      onChange={(event) => setData({ cvv: event.target.value })}
                    />
                  </div>
                </div>
                <div className="Visible_visible__yc1hi Visible_md__8ExJP">
                  <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
                </div>
              </div>
            </div>
            <div className="Visible_visible__yc1hi">
              <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
            </div>
            {gatewayToUse === "appsnappay" && (
              <div className="Row_row__fASh3">
                <div className="Col_col__YJ9Hr Col_col-xs-6___goDc Col_col-md-6__Qdn2B">
                  <div className="c-iGxTuJ text-input">
                    <label className="c-bYyLVZ label">CEP</label>
                    <div className="c-hPQFJZ text-input-container">
                      <input
                        placeholder={"00000-000"}
                        maxLength={9}
                        inputMode="numeric"
                        name="card.zip"
                        className="c-hSXWqr"
                        value={zip}
                        onChange={(event) =>
                          setData({ zip: event.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="Visible_visible__yc1hi Visible_md__8ExJP">
                    <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
                  </div>
                </div>
                <div className="Col_col__YJ9Hr Col_col-xs-6___goDc Col_col-md-6__Qdn2B">
                  <div className="c-iGxTuJ text-input">
                    <label className="c-bYyLVZ label">Número da casa</label>
                    <div className="c-hPQFJZ text-input-container">
                      <input
                        placeholder={"ABC"}
                        maxLength={10}
                        inputMode="text"
                        name="card.number"
                        className="c-hSXWqr"
                        value={number}
                        onChange={(event) =>
                          setData({ number: event.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="Visible_visible__yc1hi Visible_md__8ExJP">
                    <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
                  </div>
                </div>
              </div>
            )}
            <div className="Visible_visible__yc1hi">
              <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
            </div>
          </>
        ) : typePay === "pix" ? (
          <></>
        ) : (
          <></>
        )}
      </div>
      <div className="Visible_visible__yc1hi">
        <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
      </div>
    </div>
  );
};

export default PaymentData;
