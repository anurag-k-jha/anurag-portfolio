import { Resend } from "resend";

export async function POST(request) {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.FROM_EMAIL;

  if (!apiKey || !fromEmail) {
    return Response.json(
      {
        success: false,
        message: "The contact email service is not configured yet.",
      },
      { status: 503 }
    );
  }

  try {
    const { email, subject, message } = await request.json();

    if (!email || !subject || !message) {
      return Response.json(
        { success: false, message: "Please provide all required fields." },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);

    const result = await resend.emails.send({
      from: fromEmail,
      to: [fromEmail],
      replyTo: email,
      subject: subject,
      text: message,
    });

    return Response.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Contact email error:", error);

    return Response.json(
      { success: false, message: "Unable to send your message right now." },
      { status: 500 }
    );
  }
}