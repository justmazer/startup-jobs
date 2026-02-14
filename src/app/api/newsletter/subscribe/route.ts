import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { resend } from "@/lib/resend";

const subscribeSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = subscribeSchema.parse(body);

    // Insert subscriber (ignore conflict = already subscribed)
    await db
      .insert(newsletterSubscribers)
      .values({
        email,
        isConfirmed: true,
      })
      .onConflictDoNothing({ target: newsletterSubscribers.email });

    // Add to Resend audience
    if (process.env.RESEND_AUDIENCE_ID) {
      try {
        await resend.contacts.create({
          email,
          audienceId: process.env.RESEND_AUDIENCE_ID,
        });
      } catch {
        // Non-critical — subscriber is saved to DB
      }
    }

    // Send welcome email
    try {
      await resend.emails.send({
        from: "Startup Jobs <notifications@startupjobs.com>",
        to: email,
        subject: "Welcome to Startup Jobs Newsletter",
        html: `
          <h2>Welcome!</h2>
          <p>Thanks for subscribing to the Startup Jobs newsletter.</p>
          <p>You'll receive curated updates about new job openings at top VC-backed startups.</p>
          <p>— The Startup Jobs Team</p>
        `,
      });
    } catch {
      // Non-critical
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: err.issues[0].message },
        { status: 400 }
      );
    }
    console.error("Newsletter subscribe error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
