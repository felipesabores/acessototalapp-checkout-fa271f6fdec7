import { SentryAPIError, withErrorHandler } from "@/utils/sentryError";
import axios from "axios";
import { isAxiosError } from "axios";
import { NextResponse } from "next/server";
const api = axios.create({
  baseURL: process.env.API_URL,
  headers: { "x-api-key": process.env.API_KEY_SECRET },
});

export const POST = withErrorHandler(async (req: Request) => {
  try {
    const data = await req.json();
    const res = await api.post(`${process.env.API_URL}/invoice/checkout/${data.id}`);
    if (res.data.status === "CONFIRMED" || res.data.status === "RECEIVED") {
      return NextResponse.json({ confirmed: true });
    }
    return NextResponse.json({ confirmed: false });
  } catch (error) {
    const message = isAxiosError(error)
      ? (error.response?.data as { message: string })?.message
      : (error as Error).message;

    console.error(new Date().toISOString(), error);
    throw new SentryAPIError(message);
  }
});
