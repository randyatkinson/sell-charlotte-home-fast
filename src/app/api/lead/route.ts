import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  console.log("🔥 API ROUTE HIT");

  const formData = await request.formData();

  const address = formData.get("address");
  const name = formData.get("name");
  const phone = formData.get("phone");

  if (!address || !name || !phone) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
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

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      envelope: {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO,
      },
      subject: "New Cash Home Offer Lead",
      text: `New lead received:

Name: ${name}
Phone: ${phone}
Property Address: ${address}
`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ EMAIL ERROR:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
