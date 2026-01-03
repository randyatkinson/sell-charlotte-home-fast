import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  const formData = await request.formData();

  const address = String(formData.get("address") || "");
  const name = String(formData.get("name") || "");
  const phone = String(formData.get("phone") || "");
  const email = String(formData.get("email") || "");
  const reason = String(formData.get("reason") || "");
  const condition = String(formData.get("condition") || "");
  const timeline = String(formData.get("timeline") || "");
  const notes = String(formData.get("notes") || "");
  const sourcePage = String(formData.get("sourcePage") || "");

  if (!address || !name || !phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.mail.yahoo.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const subject = `NEW LEAD${reason ? ` – ${reason}` : ""} (${phone})`;

  const body = `
🔥 NEW CASH OFFER LEAD

Property Address:
${address}

Reason For Selling:
${reason || "Not provided"}

Property Condition:
${condition || "Not provided"}

Timeline:
${timeline || "Not provided"}

Notes:
${notes || "None"}

Contact Info:
Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}

Source Page:
${sourcePage || "Unknown"}

----------------------------------------
SellCharlotteHomeFast.com
`;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject,
      text: body,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ EMAIL ERROR:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
