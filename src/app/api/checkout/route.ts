import axios from "axios";
import { isAxiosError } from "axios";
import { NextResponse } from "next/server";
import { SentryAPIError, withErrorHandler } from "@/utils/sentryError";
import * as Sentry from "@sentry/nextjs";

const api = axios.create({
  baseURL: process.env.API_URL,
  headers: { "x-api-key": process.env.API_KEY_SECRET },
});


export const POST = withErrorHandler(async (req: Request): Promise<Response> => {
  try {
    const data = await req.json();

    const sendData = await api.post("/payment/generate-payment", data)
    return NextResponse.json(sendData.data)
  } catch (error) {
    Sentry.captureMessage((error as Error).message);

    let message = "Erro interno inesperado";
    if (isAxiosError(error)) {
      message = (error.response?.data as any)?.message || error.message;
    } else if (error instanceof Error) {
      message = error.message;
    }
    throw new SentryAPIError(message)
  }
});
