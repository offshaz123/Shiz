import { isAdmin } from "@/lib/auth";
import { isFontFile, legalFont, saveLegalFont } from "@/lib/plate-maker";

// Admin → Plate maker: the shop's road-legal font file. Admin only, never public.
const slotOf = (v: unknown) => (v === "bike" ? "bike" : "car");

export async function GET(req: Request) {
  if (!(await isAdmin())) return new Response("Not allowed", { status: 401 });
  const font = await legalFont(slotOf(new URL(req.url).searchParams.get("kind"))).catch(() => null);
  if (!font) return new Response("No font yet", { status: 404 });
  return new Response(new Uint8Array(font.data), { headers: { "Content-Type": "font/ttf", "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in again." }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("font");
  if (!(file instanceof File)) return Response.json({ error: "Choose a font file." }, { status: 400 });
  if (file.size > 3_000_000) return Response.json({ error: "That file is too big for a font (3 MB at most)." }, { status: 400 });
  const data = Buffer.from(await file.arrayBuffer());
  if (!isFontFile(data)) return Response.json({ error: "That isn't a font file. Use a .ttf or .otf file." }, { status: 400 });
  try {
    await saveLegalFont(slotOf(form?.get("kind")), file.name, data);
    return Response.json({ ok: true, name: file.name });
  } catch (err) {
    console.error("Saving the plate font failed", err);
    return Response.json({ error: "Couldn't save the font. Please try again." }, { status: 500 });
  }
}
