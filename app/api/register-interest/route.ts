import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const fields = ["name", "email", "countryCode", "phone", "qualification", "tickets"] as const;
    if (!fields.every((key) => typeof data[key] === "string" && data[key].trim())) {
      return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
    }
    const values = Object.fromEntries(fields.map((key) => [key, data[key].trim()])) as Record<typeof fields[number], string>;
    if (values.name.length > 120 || values.email.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
      || !/^\+[1-9][0-9]{0,3}$/.test(values.countryCode) || !/^[0-9 ()-]{5,24}$/.test(values.phone)
      || values.phone.replace(/\D/g, "").length < 5
      || !["MBBS", "MD/MS", "MDS/BDS", "BAMS/BUMS/BHMS", "Nursing Graduate", "Others"].includes(values.qualification)
      || !["World Congress 2027", "Workshops", "Award"].includes(values.tickets)) {
      return NextResponse.json({ error: "Please check your contact details and selections." }, { status: 400 });
    }
    const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (!webhook) {
      return NextResponse.json({ error: "The interest form is not connected yet. Please contact contact@cosconcongress.com." }, { status: 503 });
    }
    const response = await fetch(webhook, {
      method: "POST",
      body: new URLSearchParams({ ...values, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok || result.result !== "success") throw new Error("Submission was not acknowledged");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unable to send your details. Please try again or contact the COSCON team." }, { status: 502 });
  }
}
