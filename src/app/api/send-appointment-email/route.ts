import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { render } from "@react-email/components";
import React from "react";
import AppointmentConfirmationEmail from "@/src/components/emails/AppointmentConfirmationEmail";
import transporter from "@/src/lib/mailer";

export async function POST(request: Request) {
  try {
    // Only signed-in users may trigger an email, and only to their own address —
    // otherwise this route could be abused to send mail from our Gmail account.
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await currentUser();
    const userEmail = user?.primaryEmailAddress?.emailAddress;
    if (!userEmail) {
      return NextResponse.json({ error: "No email address on account" }, { status: 400 });
    }

    const body = await request.json();
    const { doctorName, appointmentDate, appointmentTime, appointmentType, duration, price } = body;

    if (!doctorName || !appointmentDate || !appointmentTime) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const emailElement = React.createElement(AppointmentConfirmationEmail, {
      doctorName,
      appointmentDate,
      appointmentTime,
      appointmentType,
      duration,
      price,
    });

    const [html, text] = await Promise.all([
      render(emailElement),
      render(emailElement, { plainText: true }),
    ]);

    const info = await transporter.sendMail({
      from: `"Dentosi" <${process.env.SMTP_USER}>`,
      to: userEmail,
      subject: "Appointment Confirmation - Dentosi",
      html,
      text,
    });

    return NextResponse.json(
      { message: "Email sent successfully", emailId: info.messageId },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
