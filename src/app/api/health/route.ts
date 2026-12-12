import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    service: "HomeChef Hub",
    version: "1.0.0",
    routes: [
      "/",
      "/app",
      "/demo-user",
      "/demo-admin",
      "/admin",
      "/audit",
      "/architecture",
      "/data",
      "/security",
      "/docs",
      "/prompt",
      "/compliance",
      "/menu",
      "/orders",
      "/catering",
      "/promo",
      "/presentation",
      "/pitchdeck",
    ],
  });
}