import { NextResponse } from "next/server";
import { storeWaitlistSignup } from "../../../lib/waitlist/store";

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
    const dogName = safeText(body.dogName, 60);
    const breed = safeText(body.breed, 80);
    const dogAgeText = safeText(body.dogAge, 8);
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

    if (!dogName) {
      return NextResponse.json(
        {
          code: "DOG_NAME_REQUIRED",
          message: "Please enter your dog’s name.",
          requestId,
        },
        { status: 400 },
      );
    }

    if (!breed) {
      return NextResponse.json(
        {
          code: "BREED_REQUIRED",
          message: "Please enter your dog’s breed or mix.",
          requestId,
        },
        { status: 400 },
      );
    }

    const dogAge = dogAgeText ? Number(dogAgeText) : null;

    if (dogAge !== null && (!Number.isFinite(dogAge) || dogAge < 0 || dogAge > 40)) {
      return NextResponse.json(
        {
          code: "INVALID_DOG_AGE",
          message: "Please enter an age between 0 and 40.",
          requestId,
        },
        { status: 400 },
      );
    }

    const result = await storeWaitlistSignup({
      email,
      dogName,
      breed,
      dogAge,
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
