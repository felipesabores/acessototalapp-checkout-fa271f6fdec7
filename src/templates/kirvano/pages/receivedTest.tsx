import React from "react";
import { Divider, Stack, Typography } from "@mui/material";
import formatPhoneNumber from "@/utils/formatPhone";
import { Support } from "@/@types/template.type";

const ReceivedTestPage: React.FC<{ phone: string; support: Support }> = ({
  phone,
  support,
}) => {
  return (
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
          Parabéns você obteve seu teste gratuito!
        </Typography>
        <Typography
          gutterBottom
          style={{
            textAlign: "center",
            fontSize: "12pt",
          }}
        >
          Enviamos para o numero: {formatPhoneNumber(phone)} as credenciais de
          acesso!
        </Typography>
        <Typography
          gutterBottom
          style={{
            textAlign: "center",
            marginTop: "1rem",
          }}
        >
          Caso não tenha recebido as credenciais
          <br />
          entre em contato com o nosso suporte pelo número{" "}
          {formatPhoneNumber(support?.phone ?? "")}
        </Typography>
      </div>
    </Stack>
  );
};

export default ReceivedTestPage;
