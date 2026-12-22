import { field, sendToShop } from "@/lib/mail";
import { clientIp, rateLimited } from "@/lib/places";

// Contact form: 3 messages a minute from one connection and 20 an hour in
// total, plus a hidden field only bots fill in, so it can't be used to flood
// the shop's inbox.
const hourly: number[] = [];

export async function POST(req: Request) {
  if (rateLimited(`contact:${clientIp(req)}`, 3)) return Response.json({ error: "Please wait a minute before sending another message." }, { status: 429 });
  const now = Date.now();
  while (hourly.length && hourly[0] < now - 3_600_000) hourly.shift();
  if (hourly.length >= 20) return Response.json({ error: "We're getting a lot of messages. Please WhatsApp or call us instead." }, { status: 429 });
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ error: "Your message could not be read. Please try again." }, { status: 400 });
  }
  if (field(form, "website")) return Response.json({ ok: true });
  hourly.push(now);
  const name = field(form, "name");
  const email = field(form, "email");
  const phone = field(form, "phone", 40);
  const ref = field(form, "ref", 20);
  const message = field(form, "message", 5000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message)
    return Response.json({ error: "Please fill in your name, email and message." }, { status: 400 });

  try {
    await sendToShop({
      subject: `Website enquiry from ${name}${ref ? ` (order ${ref})` : ""}`,
      text: [`Name: ${name}`, `Email: ${email}`, phone && `Phone: ${phone}`, ref && `Order: ${ref}`, "", message]
        .filter((l) => l !== "")
        .join("\n"),
      replyTo: email,
    });
  } catch (err) {
    console.error("Contact email failed", err);
    return Response.json({ error: "Your message couldn't be sent. Please call or WhatsApp us." }, { status: 500 });
  }
  return Response.json({ ok: true });
}
