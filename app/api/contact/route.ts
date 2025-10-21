import { contactFormSchema } from "@/lib/contact";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { ZodError } from "zod";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const data = contactFormSchema.parse(json);

    console.info("Contact submission received", {
      name: data.name,
      email: data.email,
      phone: data.phone,
      vehicleInterest: data.vehicleInterest
    });

    const contactEmail = process.env.CONTACT_EMAIL;
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM_EMAIL || contactEmail;

    if (contactEmail && smtpHost && smtpPort && smtpUser && smtpPass && smtpFrom) {
      const portNumber = Number.parseInt(smtpPort, 10) || 587;
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: portNumber,
        secure: portNumber === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });

      await transporter.sendMail({
        from: smtpFrom,
        to: contactEmail,
        subject: `New inquiry from ${data.name}`,
        replyTo: data.email,
        text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nVehicle Interest: ${data.vehicleInterest}\nMessage:\n${data.message}`
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          errors: error.flatten().fieldErrors
        },
        { status: 400 }
      );
    }

    console.error("Contact submission failed", error);
    return NextResponse.json({ success: false, message: "Unable to submit request." }, { status: 500 });
  }
}
