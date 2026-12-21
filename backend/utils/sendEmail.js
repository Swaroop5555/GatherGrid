import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

export const sendEmail = async ({ to, subject, html, replyTo }) => {
    if (!resend) {
        throw new Error("RESEND_API_KEY is missing in the backend environment.");
    }

    const from = process.env.RESEND_FROM_EMAIL || "GatherGrid <onboarding@resend.dev>";

    const { data, error } = await resend.emails.send({
        from,
        to: [to],
        subject,
        html,
        ...(replyTo ? { replyTo } : {})
    });

    if (error) {
        console.error("RESEND EMAIL ERROR:", {
            name: error.name,
            message: error.message
        });
        throw new Error(error.message || "Resend could not send the email.");
    }

    console.log("GatherGrid email accepted by Resend:", data?.id);
    return data;
};
