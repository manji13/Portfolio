import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return Response.json({ success: false, error: "Name, email, subject and message are required." }, { status: 400 });
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpUser || !smtpPass) {
      return Response.json({ success: false, error: "Email service is not configured." }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: smtpUser, pass: smtpPass },
    });

    const escapeHtml = (value) => String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      replyTo: email,
      to: smtpUser,
      subject: `Portfolio: ${escapeHtml(subject)} - ${escapeHtml(name)}`,
      html: `<h2>Portfolio Contact Form</h2><p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Subject:</b> ${escapeHtml(subject)}</p><p><b>Message:</b></p><p>${escapeHtml(message).replaceAll("\n", "<br>")}</p>`,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return Response.json({ success: false, error: "Unable to send message." }, { status: 500 });
  }
}
