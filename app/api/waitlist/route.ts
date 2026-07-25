import { NextResponse } from "next/server";
import { cities } from "../../content";

export const runtime = "nodejs";

type Signup = {
  email: string;
  city: string;
  dogName: string;
  createdAt: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function safeText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

async function sendToWebhook(signup: Signup) {
  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (!webhook) return null;

  const response = await fetch(webhook, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.WAITLIST_WEBHOOK_TOKEN
        ? { Authorization: `Bearer ${process.env.WAITLIST_WEBHOOK_TOKEN}` }
        : {}),
    },
    body: JSON.stringify(signup),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) throw new Error("Webhook rejected signup");
  return "created";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const email = safeText(body.email, 254).toLowerCase();
    const city = safeText(body.city, 80);
    const dogName = safeText(body.dogName, 60);
    const company = safeText(body.company, 100);

    if (company) {
      return NextResponse.json({ message: "You’re in the founding pack." });
    }

    if (!emailPattern.test(email)) {
      return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
    }

    if (!cities.includes(city as (typeof cities)[number])) {
      return NextResponse.json({ message: "Please choose a city." }, { status: 400 });
    }

    const signup: Signup = {
      email,
      city,
      dogName,
      createdAt: new Date().toISOString(),
    };

    const result = await sendToWebhook(signup);

    if (!result) {
      return NextResponse.json(
        { message: "The founding pack list is opening shortly. Please check back soon." },
        { status: 503 },
      );
    }

    return NextResponse.json({
      message: "Your spot is saved.",
    });
  } catch {
    return NextResponse.json(
      { message: "We couldn’t save your spot just yet. Please try again in a moment." },
      { status: 500 },
    );
  }
}
