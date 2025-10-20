import { NextResponse } from "next/server"

export async function GET() {
  const manifest = {
    accountAssociation: {
      header:
        "eyJmaWQiOjEzNjk5NjEsInR5cGUiOiJhdXRoIiwia2V5IjoiMHgwYTExNDc1M2EyNkMyNzI2QTAxMkY2MzgzMjU4M2I1RGMxNkVDOTAzIn0",
      payload: "eyJkb21haW4iOiJ2MC1wb3MtbWluaS1hcHAudmVyY2VsLmFwcCJ9",
      signature: "oGW2uB7Xtz88iPARJodWfLda9B70jPVR0WFVW7T7PR0TxqvJq56jYHyDDM83S73BV+FePvDaAgjVS2JNrw1GZRs=",
    },
    frame: {
      version: "1",
      name: "Cast-POS",
      iconUrl: "https://v0-pos-mini-app.vercel.app/icon-192.jpg",
      homeUrl: "https://v0-pos-mini-app.vercel.app",
      splashImageUrl: "https://v0-pos-mini-app.vercel.app/icon-512.jpg",
      splashBackgroundColor: "#10b981",
      webhookUrl: "https://v0-pos-mini-app.vercel.app/api/webhook",
    },
  }

  return NextResponse.json(manifest, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
