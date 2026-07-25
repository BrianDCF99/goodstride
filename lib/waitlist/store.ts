import { getSupabaseAdmin } from "../supabase/admin";

export type WaitlistSignup = {
  email: string;
  city: string;
  dogName: string;
};

export type WaitlistStoreResult =
  | { status: "stored" }
  | { status: "not_configured" }
  | { status: "failed" };

export async function storeWaitlistSignup(
  signup: WaitlistSignup,
): Promise<WaitlistStoreResult> {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return { status: "not_configured" };
  }

  const { error } = await supabase
    .from("waitlist_signups")
    .upsert(
      {
        email: signup.email,
        city: signup.city,
        dog_name: signup.dogName || null,
        source: "goodstride-landing-page",
      },
      {
        onConflict: "email",
        ignoreDuplicates: true,
      },
    );

  if (error) {
    return { status: "failed" };
  }

  return { status: "stored" };
}
