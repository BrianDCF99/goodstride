import { NextResponse } from "next/server";
import { storeWaitlistSignup } from "../../../lib/waitlist/store";
import { cities } from "../../content";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function safeText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  const requestId = crypto.randomUUID();
  let body: Record<string, unknown>;

  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      {
        code: "INVALID_JSON",
        message: "We couldn’t process that request. Please try again.",
        requestId,
      },
      { status: 400 },
    );
  }

  try {
    const email = safeText(body.email, 254).toLowerCase();
    const city = safeText(body.city, 80);
    const dogName = safeText(body.dogName, 60);
    const company = safeText(body.company, 100);

    if (company) {
      return NextResponse.json({
        code: "WAITLIST_SIGNUP_SAVED",
        message: "You’re in the founding pack.",
        requestId,
      });
    }

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        {
          code: "INVALID_EMAIL",
          message: "Please enter a valid email address.",
          requestId,
        },
        { status: 400 },
      );
    }

    if (!cities.includes(city as (typeof cities)[number])) {
      return NextResponse.json(
        {
          code: "INVALID_CITY",
          message: "Please choose a city.",
          requestId,
        },
        { status: 400 },
      );
    }

    const result = await storeWaitlistSignup({
      email,
      city,
      dogName,
    });

    if (result.status === "not_configured") {
      return NextResponse.json(
        {
          code: "WAITLIST_NOT_CONFIGURED",
          message: "The founding pack list is opening shortly. Please check back soon.",
          requestId,
        },
        { status: 503 },
      );
    }

    if (result.status === "failed") {
      console.error("waitlist_signup_failed", { requestId });
      return NextResponse.json(
        {
          code: "WAITLIST_UNAVAILABLE",
          message: "We couldn’t save your spot just yet. Please try again in a moment.",
          requestId,
        },
        { status: 503 },
      );
    }

    return NextResponse.json({
      code: "WAITLIST_SIGNUP_SAVED",
      message: "Your spot is saved.",
      requestId,
    });
  } catch {
    console.error("waitlist_request_failed", { requestId });
    return NextResponse.json(
      {
        code: "WAITLIST_INVALID_REQUEST",
        message: "We couldn’t process that request. Please try again.",
        requestId,
      },
      { status: 500 },
    );
  }
}
