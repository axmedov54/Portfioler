import "server-only";
import type { ContactMessage } from "./contact";

type Channel = { name: string; send: (message: ContactMessage) => Promise<void> };

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
}

function format({ name, email, subject, message }: ContactMessage) {
  return `${subject}\n\n${message}\n\n${name}\n${email}`;
}

/** Channels that have all of their environment variables set. */
function configuredChannels(): Channel[] {
  const env = process.env;
  const channels: Channel[] = [];

  if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) {
    channels.push({
      name: "email",
      send: (message) =>
        post(
          "https://api.resend.com/emails",
          {
            from: env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
            to: [env.CONTACT_TO_EMAIL],
            reply_to: message.email,
            subject: `Portfolio: ${message.subject}`,
            text: format(message),
          },
          { Authorization: `Bearer ${env.RESEND_API_KEY}` },
        ),
    });
  }

  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    channels.push({
      name: "telegram",
      send: (message) => {
        // Telegram rejects messages over 4096 characters.
        const text = format(message);
        return post(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          chat_id: env.TELEGRAM_CHAT_ID,
          text: text.length > 4000 ? `${text.slice(0, 3700)}…\n\n${message.name}\n${message.email}` : text,
        });
      },
    });
  }

  return channels;
}

export async function deliver(message: ContactMessage): Promise<"sent" | "not_configured" | "failed"> {
  const channels = configuredChannels();
  if (channels.length === 0) return "not_configured";

  const results = await Promise.allSettled(channels.map((channel) => channel.send(message)));
  results.forEach((result, i) => {
    if (result.status === "rejected") {
      // Only the reason is logged: the URL contains the bot token and the body is private.
      const reason = result.reason instanceof Error ? result.reason.message : "unknown error";
      console.error(`Contact delivery failed (${channels[i].name}): ${reason}`);
    }
  });
  return results.some((result) => result.status === "fulfilled") ? "sent" : "failed";
}
