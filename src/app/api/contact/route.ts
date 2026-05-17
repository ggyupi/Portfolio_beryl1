import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    // Validasi input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Semua field wajib diisi." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `[Portfolio] Pesan baru dari ${name}`,
      html: `
        <div style="font-family: monospace; background: #0a0a0a; color: #e0e0e0; padding: 32px; border-radius: 8px; border: 1px solid #00f0ff33;">
          <h2 style="color: #00f0ff; margin-top: 0; letter-spacing: 2px;">// INCOMING MESSAGE</h2>
          <hr style="border-color: #00f0ff22; margin-bottom: 24px;" />
          <p><span style="color: #888;">FROM:</span> <strong style="color: #fff;">${name}</strong></p>
          <p><span style="color: #888;">EMAIL:</span> <a href="mailto:${email}" style="color: #00f0ff;">${email}</a></p>
          <p style="color: #888; margin-top: 24px; margin-bottom: 8px;">MESSAGE:</p>
          <div style="background: #111; border-left: 3px solid #00f0ff; padding: 16px; border-radius: 4px; white-space: pre-wrap; color: #e0e0e0;">
${message}
          </div>
          <hr style="border-color: #00f0ff22; margin-top: 24px;" />
          <p style="color: #555; font-size: 12px; margin: 0;">Dikirim melalui portofolio beryl.dev</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json(
      { error: "Gagal mengirim pesan. Coba lagi nanti." },
      { status: 500 }
    );
  }
}
