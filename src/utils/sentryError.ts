import * as Sentry from "@sentry/nextjs";
import { NextResponse } from "next/server";

export class SentryAPIError extends Error {
  constructor(message: string | undefined) {
    super(message);
    this.name = "AcessoTotal";
  }
}


export function withErrorHandler(
  handler: (req: Request) => Promise<Response>
): (req: Request) => Promise<Response> {
  return async function (req: Request) {
    try {
      return await handler(req);
    } catch (error) {
      // 🔴 Garante que o erro será reportado com replay
      Sentry.captureException(error as Error);

      // 🔴 Para maior rastreabilidade, marque o erro com tag (opcional)
      Sentry.setTag("handled_by", "withErrorHandler");

      const message = error instanceof Error ? error.message : "Erro interno";
      const status = 500;

      return NextResponse.json({ message }, { status });
    }
  };
}