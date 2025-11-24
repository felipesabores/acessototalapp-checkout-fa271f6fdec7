import { Divider, Stack, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import ReceivedPaymentPage from "./receivedPay";
import { Support } from "@/@types/template.type";
import axios from "axios";

const PayPage: React.FC<{
  pay: string;
  payCode: string;
  phone: string;
  support: Support;
  invoice: string;
}> = ({ pay, payCode, phone, support, invoice }) => {
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      getStatus().then((resp) => {
        if (resp) {
          clearInterval(interval);
        }
      });
    }, 5_000);
    return () => clearInterval(interval);
  }, []);

  const getStatus = async () => {
    const response = await axios.post("/api/status", {
      id: invoice,
    });

    if (response.data.confirmed) {
      setConfirmed(true);
      return true;
    }
    return false;
  };
  return confirmed ? (
    <ReceivedPaymentPage phone={phone} support={support} />
  ) : (
    <Stack
      direction="column"
      divider={<Divider flexItem />}
      spacing={2}
      sx={{ my: 2, textAlign: "cener" }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography
          variant="subtitle2"
          gutterBottom
          style={{
            textAlign: "center",
            fontSize: "15pt",
          }}
        >
          Pague através deste pix:
        </Typography>
        <img
          src={`data:image/png;base64,${pay}`}
          style={{ maxWidth: "175px" }}
        />
        <Typography
          variant="subtitle2"
          gutterBottom
          style={{
            textAlign: "center",
            fontSize: "12pt",
          }}
        >
          Codigo copia e cola:
        </Typography>
        <div className="Row_row__fASh3">
          <div className="Col_col__YJ9Hr Col_col-md-12__tVQUG">
            <div className="c-iGxTuJ text-input">
              <div className="c-hPQFJZ text-input-container">
                <input
                  placeholder="Código PIX"
                  className="c-hSXWqr"
                  value={payCode}
                  readOnly
                  style={{
                    fontSize: '10pt',
                    cursor: 'pointer'
                  }}
                  onClick={() => {
                    if (payCode) {
                      navigator.clipboard.writeText(payCode);
                      Swal.fire({
                        title: "Pix copiado",
                        html: "O código pix foi copiado para sua área de transferência!",
                        icon: "success",
                        confirmButtonText: "Ok",
                      });
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div style={{
          fontSize: '8pt',
          marginTop: '5px'
        }}>Clique em cima do campo para copiar</div>
      </div>
    </Stack>
  );
};

export default PayPage;
