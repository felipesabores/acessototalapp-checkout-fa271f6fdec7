"use client";

import Footer from "@/templates/kirvano/footer";
import { Divider, Stack, Typography } from "@mui/material";
import React from "react";

const Error = ({ error }: { error: Error }) => {
  return (
    <div className="t-dPxhBW" data-theme="light">
      <div className="Container_container__XyVqB c-jbaGDZ">
        <div className="Row_row__fASh3 Row_justify-center__KwW64">
          <div className="Col_col__YJ9Hr c-CiTWG">
            <div className="c-fCVqhU"></div>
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
                  Oops! Ocorreu um erro desconhecido!
                </Typography>
                <Typography
                  gutterBottom
                  style={{
                    textAlign: "center",
                    fontSize: "12pt",
                  }}
                >
                  {error.message}!
                </Typography>
                <Typography
                  gutterBottom
                  style={{
                    textAlign: "center",
                    marginTop: "1rem",
                  }}
                >
                  Nosso time já está ciente e estará resolvendo esse problema!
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

export default Error;
