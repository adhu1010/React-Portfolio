import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { render, pretty } from "@react-email/render";
import validator from "validator";

import { EmailTemplate } from "@/components/template/Email";
import { selfData } from "@/constant";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const { senderName, senderEmail, reasonToContact, senderMsg } = body;

  if (
    !senderName ||
    !senderEmail ||
    !reasonToContact ||
    !senderMsg ||
    typeof senderName !== "string" ||
    typeof senderEmail !== "string" ||
    typeof reasonToContact !== "string" ||
    typeof senderMsg !== "string"
  ) {
    return NextResponse.json({ error: "Please fill in all fields." }, { status: 400 });
  }

  const cleanName = senderName.trim();
  const cleanEmail = senderEmail.trim();
  const cleanReason = reasonToContact.trim();
  const cleanMsg = senderMsg.trim();

  if (!cleanName || !cleanReason || !cleanMsg) {
    return NextResponse.json({ error: "Please fill in all fields." }, { status: 400 });
  }

  if (!validator.isEmail(cleanEmail)) {
    return NextResponse.json(
      { error: "Email address is not valid" },
      { status: 400 }
    );
  }

  // Optional QuickEmailVerification check (only when QEV_API_KEY is configured)
  if (process.env.QEV_API_KEY) {
    try {
      const qevResponse = await fetch(
        `https://api.quickemailverification.com/v1/verify?email=${encodeURIComponent(
          cleanEmail
        )}&apikey=${encodeURIComponent(process.env.QEV_API_KEY)}`
      );

      if (qevResponse.ok) {
        const data = await qevResponse.json();
        if (data.result === "invalid") {
          return NextResponse.json(
            { error: "Email address is not valid" },
            { status: 400 }
          );
        }
      }
    } catch (err) {
      console.warn("QuickEmailVerification unavailable, continuing:", err);
    }
  }

  const emailFrom = process.env.email_from || process.env.EMAIL_USER;
  const emailPassword = process.env.email_password || process.env.EMAIL_PASS;

  if (!emailFrom || !emailPassword) {
    console.error(
      "Contact API missing SMTP credentials (email_from / email_password)."
    );
    return NextResponse.json(
      {
        error: `Email service isn't configured yet. Please email me directly at ${selfData.email}.`,
      },
      { status: 503 }
    );
  }

  const htmlContent = await pretty(
    await render(
      EmailTemplate({
        userName: cleanName,
        contactReason: cleanReason,
        userMessage: cleanMsg,
      })
    )
  );

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: emailFrom,
      pass: emailPassword,
    },
  });

  // 1) Deliver the message directly to Adhwaith's inbox with replyTo set to sender
  const ownerMessage = {
    from: `"${selfData.name} Portfolio" <${emailFrom}>`,
    to: selfData.email,
    replyTo: `${cleanName} <${cleanEmail}>`,
    subject: `[Portfolio] ${cleanReason} — from ${cleanName}`,
    text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nReason: ${cleanReason}\n\nMessage:\n${cleanMsg}`,
    headers: {
      "X-Entity-Ref-ID": "portfolio-inquiry",
    },
  };

  // 2) Send a confirmation copy to the sender
  const confirmationMessage = {
    from: `"${selfData.name}" <${emailFrom}>`,
    to: `${cleanName} <${cleanEmail}>`,
    subject: `Thanks for reaching out, ${cleanName}!`,
    html: htmlContent,
    headers: {
      "X-Entity-Ref-ID": "portfolio-confirmation",
    },
  };

  try {
    await transporter.sendMail(ownerMessage);
    await transporter.sendMail(confirmationMessage).catch((confirmErr) => {
      console.warn("Confirmation email failed (owner notified):", confirmErr);
    });

    return NextResponse.json(
      {
        message: "Message sent successfully! I'll get back to you soon.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Error sending contact email:", err);
    return NextResponse.json(
      {
        error: `Failed to send email. Please reach out directly at ${selfData.email}.`,
      },
      { status: 500 }
    );
  }
}
