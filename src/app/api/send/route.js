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

    if (
      !email ||
      !subject ||
      !message ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return Response.json(
        {
          success: false,
          message: "Please provide all required fields.",
        },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
  from: fromEmail,
  to: ["anuragjha.direct@gmail.com"],
  replyTo: email.trim(),
  subject: subject.trim(),
  text: `
New message received through your portfolio contact form.

Visitor Email: ${email.trim()}

Subject: ${subject.trim()}

Message:
${message.trim()}
  `,
});

    if (error) {
      console.error("Resend rejected the email:", error);

      return Response.json(
        {
          success: false,
          message: "Resend could not send your message. Please try again later.",
        },
        { status: 502 }
      );
    }

    return Response.json({
      success: true,
      message: "Your message has been sent successfully.",
      id: data?.id,
    });
  } catch (error) {
    console.error("Contact email error:", error);

    return Response.json(
      {
        success: false,
        message: "Unable to send your message right now.",
      },
      { status: 500 }
    );
  }
}