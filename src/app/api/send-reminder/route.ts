import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { email, taskTitle, dueTime } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Check for credentials
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log("----------------------------------------");
      console.log("📧 MOCK EMAIL REMINDER (No Gmail Credentials set)");
      console.log(`To: ${email}`);
      console.log(`Subject: Reminder: ${taskTitle} is due!`);
      console.log("----------------------------------------");
      return NextResponse.json({ 
        success: true, 
        message: "Mock Mode: Gmail credentials missing. Add EMAIL_USER and EMAIL_PASS to .env.local" 
      });
    }

    // Configure Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Send Email
    await transporter.sendMail({
      from: `"TaskNest Reminder" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Reminder: ${taskTitle} is due! ⏰`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 10px;">
          <h1 style="color: #333;">Task Reminder</h1>
          <p style="color: #666; font-size: 16px;">
            This is a reminder that your task is due now at <strong>${dueTime}</strong>.
          </p>
          <div style="margin: 20px 0; padding: 15px; background-color: #f9fafb; border-radius: 8px;">
            <p style="margin: 0; font-weight: bold; font-size: 18px;">${taskTitle}</p>
          </div>
          <p style="color: #666;">
            Time to get it done!
            <br/>
            <small>(Sent via TaskNest App)</small>
          </p>
          <div style="margin-top: 30px;">
            <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard" style="background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
              Open Dashboard
            </a>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: "Email sent successfully via Gmail" });

  } catch (error: any) {
    console.error("Gmail SMTP Error:", error);
    return NextResponse.json({ 
      error: error.message || "Failed to send email",
      message: "SMTP Error: Check your App Password or Internet Connection"
    }, { status: 500 });
  }
}
