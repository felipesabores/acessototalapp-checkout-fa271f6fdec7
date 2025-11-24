import { NextRequest, NextResponse } from "next/server";
import { setCookie } from 'cookies-next/server';

export const GET = async (req: NextRequest) => {
  const res = new NextResponse()
  await setCookie('afilliate', "Test", { res, req });
  return res;
};
