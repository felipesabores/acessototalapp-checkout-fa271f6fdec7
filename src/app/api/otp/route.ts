import { SentryAPIError, withErrorHandler } from "@/utils/sentryError";
import axios, { isAxiosError } from "axios";
import { NextResponse } from "next/server";

export const POST = withErrorHandler(async (req: Request) => {
  try {
    const body = await req.json();
    await axios.post(
      `/otp`,
      {
        affiliate: body.afilliate,
        name: body.name,
        email: body.email,
        number: body.phone,
        cpf: body.cpf,
      },
      {
        baseURL: process.env.API_URL,
        headers: { "x-api-key": process.env.API_KEY_SECRET },
      }
    );

    return NextResponse.json({ status: "OK" });
  } catch (err) {
    if (isAxiosError(err)) {
      console.error(err.response?.data);
      throw new SentryAPIError(err.response?.data.message)
    } else {
      console.error(err);
    }
    throw new SentryAPIError("Bad")
  }
});
