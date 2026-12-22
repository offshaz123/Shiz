import type { RowDataPacket } from "mysql2";
import { withDb } from "./db";

/**
 * The few things the owner sets that have nowhere else to live.
 *
 * Staff keep their settings on their own row. The owner has no row, so
 * before this his phone extension lived in an environment variable
 * while everybody else typed theirs into a box on the same screen — two
 * ways to do one thing, and the first person to meet it asked why.
 */

export type SettingName =
  | "owner_extension"
  | "zadarma_pbx_id"
  | "uk_number"
  | "us_number"
  | "search_held"
  | "outreach_held";

export async function getSetting(name: SettingName): Promise<string> {
  const found = await withDb(async (db) => {
    const [rows] = await db.query<(RowDataPacket & { value: string })[]>(
      "SELECT value FROM settings WHERE name = ? LIMIT 1",
      [name],
    );
    return rows[0]?.value ?? "";
  });
  return found ?? "";
}

export async function setSetting(name: SettingName, value: string): Promise<void> {
  await withDb(async (db) => {
    await db.execute(
      `INSERT INTO settings (name, value) VALUES (?, ?)
       ON DUPLICATE KEY UPDATE value = VALUES(value)`,
      [name, value.slice(0, 255)],
    );
  }).catch(() => null);
}

/**
 * The owner's own phone extension.
 *
 * Read from the database first and from the environment second, so the
 * variable anybody already set keeps working and nothing has to be
 * undone — but the box on the screen wins, because that is the one
 * somebody will reach for.
 */
/**
 * The phone system's own account number.
 *
 * Needed because a PBX extension does not log in as "101". It logs in
 * as the PBX id and the extension joined with a hyphen — 123456-101 —
 * and nobody can guess their own. Without it the setup page would have
 * to say "ask Walid", which is how a page that exists so nobody has to
 * ask ends up being a page that tells them to ask.
 */
export async function pbxId(): Promise<string> {
  return getSetting("zadarma_pbx_id");
}

/**
 * Which of our numbers a business should see ringing them.
 *
 * A London number on a Dallas roofer's phone is a number he does not
 * ring back, and that is the entire reason for buying an American one.
 * Each country's number is set here and chosen when the call is
 * placed, from the country the business is in.
 *
 * Blank is a real answer and the safe one: nothing is sent to the
 * phone system and the call goes out however the extension is already
 * set up, which is what happened before any of this existed.
 */
export async function callerIdFor(region: "uk" | "us"): Promise<string> {
  return getSetting(region === "us" ? "us_number" : "uk_number");
}

export async function ownerExtension(): Promise<string> {
  const saved = await getSetting("owner_extension");
  return saved || process.env.ZADARMA_OWNER_EXTENSION || "";
}

/**
 * Whether the daily job may go looking for NEW businesses.
 *
 * Asked for on 2026-12-21: "don't get more businesses until these emails
 * have been sent". Held by default — true unless the setting has been
 * explicitly turned back on — because that is the only way the hold takes
 * effect the moment it is deployed. Nobody but the owner can write to the
 * live database, so a default of "off" would have meant the instruction did
 * nothing until somebody found the switch.
 *
 * Only the searching stops. Scanning carries on, because scanning works
 * through businesses already found — it is what turns a "not scanned" one
 * into one that can be written to — and stopping it would shrink the very
 * backlog this is meant to give room to clear.
 */
export async function searchHeld(): Promise<boolean> {
  return (await getSetting("search_held")) !== "0";
}

/**
 * Cold outreach held until the owner resumes it.
 *
 * Set automatically when the mail provider switches sending off for the
 * mailbox, because the moment they switch it back on the sequence would
 * otherwise go straight back to the volume that got it switched off.
 * Empty means not held; anything else is the reason, shown on screen.
 */
export async function outreachHeldReason(): Promise<string> {
  return getSetting("outreach_held");
}
