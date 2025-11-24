import React from "react";
import { Divider, Stack, Typography } from "@mui/material";
import formatPhoneNumber from "@/utils/formatPhone";
import { Support } from "@/@types/template.type";
import Footer from "../footer";
import Banner from "../banner";
import { CheckoutData } from "@/@types/checkoutData.type";

const NotFoundPage: React.FC<{ checkoutData: CheckoutData }> = ({
  checkoutData,
}) => {
  return (
    <div className="t-dPxhBW" data-theme="light">
      <div className="Container_container__XyVqB c-jbaGDZ">
        <div className="Row_row__fASh3 Row_justify-center__KwW64">
          <div className="Col_col__YJ9Hr c-CiTWG">
            <div className="c-fCVqhU">
              <Banner src={checkoutData.banner} />
            </div>
            <Stack
              direction="column"
              divider={<Divider flexItem />}
              spacing={2}
              sx={{ my: 2, textAlign: "cener" }}
            >
              <div>
                <Typography
                  variant="subtitle2"
                  gutterBottom
                  style={{
                    textAlign: "center",
                    fontSize: "15pt",
                  }}
                >
                  Oops! Essa fatura não existe!
                </Typography>
                <Typography
                  gutterBottom
                  style={{
                    textAlign: "center",
                    fontSize: "12pt",
                  }}
                >
                  Infelizmente essa fatura não existe!
                </Typography>
                <Typography
                  gutterBottom
                  style={{
                    textAlign: "center",
                    marginTop: "1rem",
                  }}
                >
                  Se você acredita que isto é um erro
                  <br />
                  entre em contato com o nosso suporte pelo número{" "}
                  {formatPhoneNumber(checkoutData.support?.phone ?? "")}
                </Typography>
              </div>
            </Stack>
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

export default NotFoundPage;
