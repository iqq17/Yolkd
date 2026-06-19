import { NextResponse } from "next/server";

type Body = { email?: string; source?: string };

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  const email = body.email?.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email." }, { status: 400 });
  }

  const klaviyoKey = process.env.KLAVIYO_API_KEY;
  const klaviyoList = process.env.KLAVIYO_LIST_ID;

  // Integrate with Klaviyo when configured; otherwise accept gracefully.
  if (klaviyoKey && klaviyoList) {
    try {
      const res = await fetch(
        "https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/",
        {
          method: "POST",
          headers: {
            Authorization: `Klaviyo-API-Key ${klaviyoKey}`,
            "Content-Type": "application/json",
            revision: "2024-10-15",
          },
          body: JSON.stringify({
            data: {
              type: "profile-subscription-bulk-create-job",
              attributes: {
                profiles: {
                  data: [
                    {
                      type: "profile",
                      attributes: {
                        email,
                        subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
                      },
                    },
                  ],
                },
              },
              relationships: {
                list: { data: { type: "list", id: klaviyoList } },
              },
            },
          }),
        }
      );
      if (!res.ok) {
        console.error("Klaviyo error", await res.text());
      }
    } catch (err) {
      console.error("Klaviyo request failed", err);
    }
  } else {
    console.log(`[subscribe] (demo) captured email: ${email} (${body.source ?? "site"})`);
  }

  return NextResponse.json({ ok: true, code: "WELCOME10" });
}
