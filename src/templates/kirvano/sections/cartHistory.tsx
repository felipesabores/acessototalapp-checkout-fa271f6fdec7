import { Skeleton } from "@mui/material";
import Image from "next/image";
import React from "react";

const moneyFormatter = Intl.NumberFormat("pt-BR", {
  currency: "BRL",
  currencyDisplay: "symbol",
  currencySign: "standard",
  style: "currency",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const CartHistorySection: React.FC<{
  items: { value: number; image: string; title: string }[];
  loading?: boolean;
  loadingPay: boolean;
  free?: boolean;
  finishForm: () => void;
}> = ({ items, loading, finishForm, free, loadingPay }) => {
  return (
    <div>
      <div className="c-jRPtAX c-jRPtAX-ihihSaP-css">
        {!free && (
          <>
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
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1={3} y1={6} x2={21} y2={6} />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              {!free && (
                <>
                  <h3 className="c-dLRSIm">Sua Compra</h3>
                  <div className="c-kpXnrn">
                    <div className="c-cbpDFr c-kxbvVk">
                      ({/* */}
                      {items.length}
                      {/* */})
                    </div>
                    <div
                      className="c-cbpDFr"
                      style={{
                        display: "flex",
                        gap: 8,
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      {loading ? (
                        <Skeleton
                          animation="wave"
                          variant="rectangular"
                          width={20}
                          style={{ borderRadius: "10px" }}
                        />
                      ) : (
                        items.length
                      )}
                      {/* */} {/* */}item
                    </div>
                    <div className="c-cQuWEl" />
                    <div className="c-UazGY">
                      <div className="c-gqGkzC">
                        {loading ? (
                          <Skeleton
                            animation="wave"
                            variant="rectangular"
                            width={80}
                            style={{ borderRadius: "10px" }}
                          />
                        ) : (
                          moneyFormatter.format(
                            items.reduce((p, v) => p + v.value, 0)
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="c-fixGjY">
              {loading ? (
                <div className="c-UazGY">
                  <Skeleton
                    variant="rectangular"
                    width={48}
                    style={{ borderRadius: "10px" }}
                    height={48}
                    animation="wave"
                  />
                  <div className="c-agNON" style={{ width: "100%" }}>
                    <div className="c-cnHOdj">
                      <Skeleton
                        animation="wave"
                        variant="rectangular"
                        style={{ borderRadius: "10px" }}
                      />
                    </div>
                    <div className="c-cnHOdj" style={{ marginTop: "0.8rem" }}>
                      <Skeleton
                        animation="wave"
                        variant="rectangular"
                        width={"80%"}
                        style={{ borderRadius: "10px" }}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                items.map((item, key) => (
                  <div
                    className="c-UazGY"
                    key={key}
                    style={{ marginTop: key > 0 ? "1rem" : "" }}
                  >
                    <img
                      alt="Product Image"
                      loading="lazy"
                      width={48}
                      height={48}
                      decoding="async"
                      className="c-kAurZT"
                      src={item.image}
                    />
                    <div className="c-agNON">
                      <div className="c-cnHOdj">{item.title}</div>
                      <div className="c-gqGkzC c-gqGkzC-hyvuql-bold-true">
                        {moneyFormatter.format(item.value)}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
        <div className="Visible_visible__yc1hi">
          <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
        </div>
        <button
          type="submit"
          className="c-dTzrZN c-dTzrZN-jrQeTF-variant-payment c-dTzrZN-fGHEql-full-true c-dTzrZN-AZLNF-size-lg c-dYVgeX"
          onClick={(e) => {
            e.preventDefault();
            finishForm();
          }}
          disabled={loadingPay}
        >
          <div className="c-boxGHc button-content">
            {free ? "Obter teste grátis" : "Comprar agora"}
          </div>
        </button>
      </div>
      <div className="Visible_visible__yc1hi">
        <div className="c-PJLV c-PJLV-iDQqEu-size-md" />
      </div>
    </div>
  );
};

export default CartHistorySection;
