import useStoreCheckout, { useInfoCheckout } from "@/hooks/use-hook-checkout";
import formatPhoneNumber from "@/utils/formatPhone";
import { Skeleton } from "@mui/material";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import { withMask } from "use-mask-input";

export const PersonalDataExistSection: React.FC<{
  name: string;
  email: string;
  phone: string;
  loading?: boolean;
  unlockCpf?: boolean;
}> = ({ name, email, phone, loading, unlockCpf }) => {
  const { cpf, setData } = useInfoCheckout();
  return (
    <div className="c-PJLV">
      <div className="c-jRPtAX c-jRPtAX-ihihSaP-css">
        <div className="c-kbLTBi">
          <h3 className="c-dLRSIm">Seus Dados</h3>
        </div>
        <div className="c-UazGY">
          <div className="c-bPNjhd">
            <div className="c-kbLTBi c-kbLTBi-jJBSfj-smallHeader-true">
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
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx={12} cy={7} r={4} />
                </svg>
              </div>
              <h3 className="c-dLRSIm">Identificação</h3>
            </div>
            <div className="Row_row__fASh3">
              {loading ? (
                <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
                  {" "}
                  <Skeleton
                    variant="rectangular"
                    width={"100%"}
                    style={{ borderRadius: "10px" }}
                    height={60}
                    animation="wave"
                  />
                </div>
              ) : (
                <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
                  <div className="c-iGxTuJ text-input">
                    <label className="c-bYyLVZ label">Nome completo</label>
                    <div className="c-hPQFJZ text-input-container">
                      <input
                        placeholder="Seu nome completo"
                        name="customer.name"
                        className="c-hSXWqr"
                        value={name}
                        disabled
                      />
                    </div>
                  </div>
                  <div className="Visible_visible__yc1hi Visible_md__8ExJP">
                    <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
                  </div>
                </div>
              )}

              {loading ? (
                <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
                  <Skeleton
                    variant="rectangular"
                    width={"100%"}
                    style={{ borderRadius: "10px" }}
                    height={60}
                    animation="wave"
                  />
                </div>
              ) : (
                <EmailInput defaultValue={email} onChange={() => {}} disabled />
              )}
            </div>
            <div className="Visible_visible__yc1hi">
              <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
            </div>
            <div className="Row_row__fASh3">
              {loading ? (
                <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
                  <Skeleton
                    variant="rectangular"
                    width={"100%"}
                    style={{ borderRadius: "10px" }}
                    height={60}
                    animation="wave"
                  />
                </div>
              ) : (
                <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
                  <div className="c-gDPPjB">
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
                      className="c-ftiQpe"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                    <div className="PhoneInput">
                      <div className="PhoneInputCountry">
                        <select
                          aria-label="Phone number country"
                          className="PhoneInputCountrySelect"
                          tabIndex={-1}
                        >
                          <option value="BR" selected>
                            Brazil
                          </option>
                        </select>
                        <div
                          aria-hidden="true"
                          className="PhoneInputCountryIcon PhoneInputCountryIcon--border"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 513 342"
                          >
                            <path fill="#009b3a" d="M0 0h513v342H0z" />
                            <path
                              fill="#fedf00"
                              d="m256.5 19.3 204.9 151.4L256.5 322 50.6 170.7z"
                            />
                            <circle cx="256.5" cy={171} r="80.4" fill="#FFF" />
                            <path
                              fill="#002776"
                              d="M215.9 165.7c-13.9 0-27.4 2.1-40.1 6 .6 43.9 36.3 79.3 80.3 79.3 27.2 0 51.3-13.6 65.8-34.3-24.9-31-63.2-51-106-51zm119 20.3c.9-5 1.5-10.1 1.5-15.4 0-44.4-36-80.4-80.4-80.4-33.1 0-61.5 20.1-73.9 48.6 10.9-2.2 22.1-3.4 33.6-3.4 46.8.1 89 19.5 119.2 50.6z"
                            />
                          </svg>
                        </div>
                        <div className="PhoneInputCountrySelectArrow" />
                      </div>
                      <div className="c-iGxTuJ text-input">
                        <label className="c-bYyLVZ label">Celular</label>
                        <div className="c-hPQFJZ text-input-container">
                          <input
                            type="tel"
                            autoComplete="tel"
                            maxLength={18}
                            disabled
                            placeholder="+55 (99) 99999-9999"
                            name="customer.phone"
                            className="c-hSXWqr"
                            value={formatPhoneNumber(`${phone}`)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {unlockCpf ? (
                loading ? (
                  <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
                    {" "}
                    <Skeleton
                      variant="rectangular"
                      width={"100%"}
                      style={{ borderRadius: "10px" }}
                      height={60}
                      animation="wave"
                    />
                  </div>
                ) : (
                  <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
                    <div className="c-iGxTuJ text-input">
                      <label
                        className="c-bYyLVZ label"
                        style={{ color: "red" }}
                      >
                        <b>CPF</b>
                      </label>
                      <div className="c-hPQFJZ text-input-container">
                        <input
                          placeholder="123.456.789-10"
                          name="customer.cpf"
                          className="c-hSXWqr"
                          value={cpf}
                          onChange={(event) =>
                            setData({ cpf: event.target.value })
                          }
                          ref={withMask("999.999.999-99")}
                        />
                      </div>
                    </div>
                  </div>
                )
              ) : (
                <></>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="Visible_visible__yc1hi">
        <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
      </div>
    </div>
  );
};

const EmailInput: React.FC<{
  defaultValue: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}> = ({ onChange, defaultValue, disabled }) => {
  const [showOptions, setShowOptions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const domains = [
    "@gmail.com",
    "@yahoo.com",
    "@outlook.com",
    "@live.com",
    "@hotmail.com",
  ];

  // Fecha a lista ao clicar fora
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setShowOptions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (domain: string) => {
    // Evita adicionar mais de um domínio
    const hasDomain = domains.some((d) => defaultValue.endsWith(d));
    const newValue = hasDomain
      ? defaultValue.replace(/@.*$/, domain)
      : defaultValue + domain;
    onChange(newValue);
    setShowOptions(false);
  };

  return (
    <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B" ref={containerRef}>
      <div className="c-JcNov">
        <div className="c-iGxTuJ text-input">
          <label className="c-bYyLVZ label">E-mail</label>
          <div className="c-hPQFJZ text-input-container">
            <input
              type="text"
              placeholder="Seu e-mail"
              name="customer.email"
              className="c-hSXWqr"
              value={defaultValue}
              disabled={disabled}
              onFocus={() => setShowOptions(true)}
              onChange={(e) => {
                onChange(e.target.value);
                setShowOptions(true);
              }}
            />
          </div>
        </div>
        <ul
          className={`c-ScRhV ${
            !showOptions ? "c-ScRhV-kBYYkb-show-false" : ""
          }`}
        >
          {domains.map((domain, index) => (
            <li
              key={index}
              className="c-buCIzh"
              onClick={() => handleSelect(domain)}
            >
              {domain}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const PersonalDataSection: React.FC<{
  loading?: boolean;
  confirmOtp: boolean;
  setConfirmOtp: (value: boolean) => void;
  validationOtp: boolean;
  setValidationOtp: (value: boolean) => void;
}> = ({
  loading,
  confirmOtp,
  setConfirmOtp,
  validationOtp,
  setValidationOtp,
}) => {
  const { name, email, phone, cpf, setData } = useInfoCheckout();
  const { afilliate } = useStoreCheckout();

  useEffect(() => {
    if (phone && phone.replace(/\D/g, "").length === 11 && !validationOtp) {
      setConfirmOtp(true);
      setValidationOtp(false);
    } else if (phone && phone.replace(/\D/g, "").length < 11) {
      setConfirmOtp(false);
      setValidationOtp(false);
    }
  }, [phone]);

  const requestOtp = async () => {
    try {
      await axios.post("/api/otp", {
        name,
        phone: phone.replace(/\D/g, ""),
        email,
        cpf,
        afilliate: afilliate?.id,
      });
      setValidationOtp(true);
      setConfirmOtp(false);
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Erro!",
        html: "Oops! Ocorreu um erro ao requisitar o código OTP, tente novamente!",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <div className="c-PJLV c-PJLV-hakyQ-visible-true">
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
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx={12} cy={7} r={4} />
            </svg>
          </div>
          <h3 className="c-dLRSIm">Identificação</h3>
        </div>
        <div className="Row_row__fASh3">
          <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
            {loading ? (
              <Skeleton
                variant="rectangular"
                width={"100%"}
                style={{ borderRadius: "10px" }}
                height={60}
                animation="wave"
              />
            ) : (
              <div className="c-iGxTuJ text-input">
                <label className="c-bYyLVZ label">Nome completo</label>
                <div className="c-hPQFJZ text-input-container">
                  <input
                    placeholder="Seu nome completo"
                    name="customer.name"
                    className="c-hSXWqr"
                    value={name}
                    onChange={(event) => setData({ name: event.target.value })}
                  />
                </div>
              </div>
            )}
            <div className="Visible_visible__yc1hi Visible_md__8ExJP">
              <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
            </div>
          </div>
          {loading ? (
            <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
              {" "}
              <Skeleton
                variant="rectangular"
                width={"100%"}
                style={{ borderRadius: "10px" }}
                height={60}
                animation="wave"
              />
            </div>
          ) : (
            <EmailInput
              defaultValue={email}
              onChange={(value) => setData({ email: value })}
            />
          )}
        </div>
        <div className="Visible_visible__yc1hi">
          <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
        </div>
        <div className="Row_row__fASh3">
          {loading ? (
            <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
              {" "}
              <Skeleton
                variant="rectangular"
                width={"100%"}
                style={{ borderRadius: "10px" }}
                height={60}
                animation="wave"
              />
            </div>
          ) : (
            <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
              <div className="c-iGxTuJ text-input">
                <label className="c-bYyLVZ label">CPF</label>
                <div className="c-hPQFJZ text-input-container">
                  <input
                    placeholder="123.456.789-10"
                    name="customer.cpf"
                    className="c-hSXWqr"
                    value={cpf}
                    onChange={(event) => setData({ cpf: event.target.value })}
                    ref={withMask("999.999.999-99")}
                  />
                </div>
              </div>
              <div className="Visible_visible__yc1hi Visible_md__8ExJP">
                <div className="c-PJLV c-PJLV-iDQqEu-size-md"></div>
              </div>
            </div>
          )}
          {loading ? (
            <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
              {" "}
              <Skeleton
                variant="rectangular"
                width={"100%"}
                style={{ borderRadius: "10px" }}
                height={60}
                animation="wave"
              />
            </div>
          ) : (
            <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
              <div className="c-gDPPjB">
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
                  className="c-ftiQpe"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
                <div className="PhoneInput">
                  <div className="PhoneInputCountry">
                    <select
                      aria-label="Phone number country"
                      className="PhoneInputCountrySelect"
                      tabIndex={-1}
                    >
                      <option value="BR" selected>
                        Brazil
                      </option>
                    </select>
                    <div
                      aria-hidden="true"
                      className="PhoneInputCountryIcon PhoneInputCountryIcon--border"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 513 342"
                      >
                        <path fill="#009b3a" d="M0 0h513v342H0z" />
                        <path
                          fill="#fedf00"
                          d="m256.5 19.3 204.9 151.4L256.5 322 50.6 170.7z"
                        />
                        <circle cx="256.5" cy={171} r="80.4" fill="#FFF" />
                        <path
                          fill="#002776"
                          d="M215.9 165.7c-13.9 0-27.4 2.1-40.1 6 .6 43.9 36.3 79.3 80.3 79.3 27.2 0 51.3-13.6 65.8-34.3-24.9-31-63.2-51-106-51zm119 20.3c.9-5 1.5-10.1 1.5-15.4 0-44.4-36-80.4-80.4-80.4-33.1 0-61.5 20.1-73.9 48.6 10.9-2.2 22.1-3.4 33.6-3.4 46.8.1 89 19.5 119.2 50.6z"
                        />
                      </svg>
                    </div>
                    <div className="PhoneInputCountrySelectArrow" />
                  </div>
                  <div className="c-iGxTuJ text-input">
                    <label className="c-bYyLVZ label">Celular</label>
                    <div className="c-hPQFJZ text-input-container">
                      <input
                        type="tel"
                        autoComplete="tel"
                        maxLength={18}
                        placeholder="+55 (99) 99999-9999"
                        name="customer.phone"
                        className="c-hSXWqr"
                        defaultValue={""}
                        ref={withMask("(99) 99999-9999")}
                        onChange={(event) =>
                          setData({
                            phone: event.target.value.replace(/\D/g, ""),
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    fontSize: "9pt",
                    marginTop: "4px",
                  }}
                >
                  (O código será enviado para o Whatsapp)
                </div>
              </div>
              {!confirmOtp && validationOtp && (
                <div className="Visible_visible__yc1hi Visible_md__8ExJP">
                  <div className="c-PJLV c-PJLV-iDQqEu-size-md"></div>
                </div>
              )}
            </div>
          )}
          {confirmOtp && !validationOtp && (
            <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
              <div className="c-gDPPjB">
                <div
                  className="text-input-container"
                  style={{ marginTop: "1.2rem" }}
                >
                  <button
                    type="submit"
                    onClick={(e) => {
                      e.preventDefault();
                      requestOtp();
                    }}
                    className="c-dTzrZN c-dTzrZN-jrQeTF-variant-payment c-dTzrZN-fGHEql-full-true c-dTzrZN-AZLNF-size-lg c-dYVgeX"
                    style={{
                      width: "100%",
                    }}
                  >
                    <div className="c-boxGHc button-content">
                      Validar Número
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}
          {!confirmOtp && validationOtp && (
            <div className="Col_col__YJ9Hr Col_col-md-6__Qdn2B">
              <div className="c-iGxTuJ text-input">
                <label className="c-bYyLVZ label">Código OTP</label>
                <div className="c-hPQFJZ text-input-container">
                  <input
                    placeholder="Código OTP"
                    name="otp"
                    className="c-hSXWqr"
                    maxLength={4}
                    minLength={4}
                    onChange={(event) => setData({ otp: event.target.value })}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="Visible_visible__yc1hi">
        <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
      </div>
    </div>
  );
};

export default PersonalDataSection;
