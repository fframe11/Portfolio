import { NextResponse } from "next/server";

import { siteConfig } from "@/config/site";

export async function GET() {
  return NextResponse.redirect(
    process.env.NEXT_PUBLIC_DISCORD_LINK || siteConfig.links.github
  );
}
