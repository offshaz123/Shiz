import mysql from "mysql2/promise";

// MySQL connection (Hostinger: hPanel → Databases → MySQL Databases, host is
// usually "localhost"). Tables are created automatically on first use.

export function isDbConfigured() {
  return Boolean(process.env.DB_NAME && process.env.DB_USER);
}

let pool: mysql.Pool | null = null;
let ready: Promise<void> | null = null;

function getPool() {
  if (!isDbConfigured()) throw new Error("Database is not configured");
  pool ??= mysql.createPool({
    // Node can resolve "localhost" to the IPv6 address ::1, while MySQL on
    // shared hosting usually only listens on 127.0.0.1, so use that directly.
    host: !process.env.DB_HOST || process.env.DB_HOST === "localhost" ? "127.0.0.1" : process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 5,
    charset: "utf8mb4",
    dateStrings: false,
  });
  return pool;
}

const schema = [
  `CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(190) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(200) NOT NULL,
    phone VARCHAR(40) NOT NULL DEFAULT '',
    address1 VARCHAR(200) NOT NULL DEFAULT '',
    address2 VARCHAR(200) NOT NULL DEFAULT '',
    town VARCHAR(100) NOT NULL DEFAULT '',
    postcode VARCHAR(12) NOT NULL DEFAULT '',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) CHARACTER SET utf8mb4`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token CHAR(64) PRIMARY KEY,
    user_id INT NULL,
    is_admin TINYINT NOT NULL DEFAULT 0,
    expires_at DATETIME NOT NULL,
    INDEX (user_id)
  ) CHARACTER SET utf8mb4`,
  `CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ref VARCHAR(20) NOT NULL UNIQUE,
    user_id INT NULL,
    status VARCHAR(20) NOT NULL,
    customer_name VARCHAR(200) NOT NULL,
    email VARCHAR(190) NOT NULL,
    phone VARCHAR(40) NOT NULL,
    address1 VARCHAR(200) NOT NULL,
    address2 VARCHAR(200) NOT NULL DEFAULT '',
    town VARCHAR(100) NOT NULL,
    postcode VARCHAR(12) NOT NULL,
    items LONGTEXT NOT NULL,
    delivery_name VARCHAR(100) NOT NULL,
    delivery_price INT NOT NULL,
    subtotal INT NOT NULL,
    total INT NOT NULL,
    amount_paid INT NULL,
    card_brand VARCHAR(30) NULL,
    card_last4 VARCHAR(4) NULL,
    stripe_session_id VARCHAR(255) NULL,
    docs_status VARCHAR(20) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    paid_at DATETIME NULL,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX (user_id), INDEX (email), INDEX (status), INDEX (created_at)
  ) CHARACTER SET utf8mb4`,
  `CREATE TABLE IF NOT EXISTS documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    kind VARCHAR(30) NOT NULL,
    filename VARCHAR(200) NOT NULL,
    mime VARCHAR(100) NOT NULL,
    data LONGBLOB NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (order_id)
  ) CHARACTER SET utf8mb4`,
  `CREATE TABLE IF NOT EXISTS discount_codes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(40) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    kind VARCHAR(10) NOT NULL,
    value INT NOT NULL,
    first_order_only TINYINT NOT NULL DEFAULT 0,
    min_spend INT NOT NULL DEFAULT 0,
    max_uses INT NULL,
    uses INT NOT NULL DEFAULT 0,
    expires_at DATETIME NULL,
    active TINYINT NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) CHARACTER SET utf8mb4`,
  // Reviews customers leave on the website. Shown only once the shop approves them.
  `CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    email VARCHAR(190) NOT NULL,
    rating TINYINT NOT NULL,
    body TEXT NOT NULL,
    verified TINYINT NOT NULL DEFAULT 0,
    status VARCHAR(10) NOT NULL DEFAULT 'pending',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (status)
  ) CHARACTER SET utf8mb4`,
  // Review requests sent from Admin → Reviews, so nobody is asked twice in a month.
  `CREATE TABLE IF NOT EXISTS review_requests (
    email VARCHAR(190) PRIMARY KEY,
    name VARCHAR(80) NULL,
    sent_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  // Every email sent about an order, so the admin can see it went (or didn't).
  `CREATE TABLE IF NOT EXISTS email_log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    kind VARCHAR(20) NOT NULL,
    recipient VARCHAR(190) NOT NULL,
    status VARCHAR(10) NOT NULL,
    error VARCHAR(300) NULL,
    token CHAR(32) NULL UNIQUE,
    opened_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (order_id)
  ) CHARACTER SET utf8mb4`,
  // When an order moved to each stage (in production, dispatched, ...).
  `CREATE TABLE IF NOT EXISTS order_events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    event VARCHAR(20) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (order_id)
  ) CHARACTER SET utf8mb4`,
  // Monday report emails already sent, one row per week, so a restart never sends two.
  // Price changes made in Admin → Prices (pence). A future starts_at is a
  // scheduled change; the latest one that has started is the current price.
  `CREATE TABLE IF NOT EXISTS price_changes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    style VARCHAR(20) NOT NULL,
    pair INT NOT NULL,
    single INT NOT NULL,
    starts_at DATETIME NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (style, starts_at)
  ) CHARACTER SET utf8mb4`,
  // Phones that get a notification for each new order (Admin → Notifications).
  `CREATE TABLE IF NOT EXISTS push_subscriptions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    endpoint VARCHAR(600) NOT NULL,
    p256dh VARCHAR(200) NOT NULL,
    auth VARCHAR(100) NOT NULL,
    label VARCHAR(100) NOT NULL DEFAULT '',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY (endpoint(255))
  ) CHARACTER SET utf8mb4`,
  // Settings the site creates for itself (e.g. the notification keys).
  // Admin 2-step login: browsers trusted for 30 days, logins half done
  // (password right, code still to type), and lock-outs after wrong tries.
  `CREATE TABLE IF NOT EXISTS admin_devices (
    token_hash CHAR(64) PRIMARY KEY,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME NOT NULL
  ) CHARACTER SET utf8mb4`,
  `CREATE TABLE IF NOT EXISTS admin_pending (
    token_hash CHAR(64) PRIMARY KEY,
    secret VARCHAR(64) NULL,
    expires_at DATETIME NOT NULL
  ) CHARACTER SET utf8mb4`,
  `CREATE TABLE IF NOT EXISTS login_locks (
    name VARCHAR(80) PRIMARY KEY,
    fails INT NOT NULL DEFAULT 0,
    until DATETIME NULL
  ) CHARACTER SET utf8mb4`,
  // "Forgot password" links: single use, one hour.
  `CREATE TABLE IF NOT EXISTS password_resets (
    token_hash CHAR(64) PRIMARY KEY,
    user_id INT NOT NULL,
    expires_at DATETIME NOT NULL,
    used_at DATETIME NULL,
    INDEX (user_id)
  ) CHARACTER SET utf8mb4`,
  `CREATE TABLE IF NOT EXISTS app_settings (
    name VARCHAR(50) PRIMARY KEY,
    value TEXT NOT NULL
  ) CHARACTER SET utf8mb4`,
  // Visits to the shop by where they came from (Admin → Insights). Counts
  // only: nothing about who visited.
  `CREATE TABLE IF NOT EXISTS visits (
    day DATE NOT NULL,
    source VARCHAR(20) NOT NULL,
    count INT NOT NULL DEFAULT 0,
    PRIMARY KEY (day, source)
  ) CHARACTER SET utf8mb4`,
  // How far visits got (plate builder, basket, checkout) by where they came
  // from, for the "from visit to sale" chart on Admin → Insights. Counts only.
  `CREATE TABLE IF NOT EXISTS funnel (
    day DATE NOT NULL,
    source VARCHAR(20) NOT NULL,
    step VARCHAR(20) NOT NULL,
    count INT NOT NULL DEFAULT 0,
    PRIMARY KEY (day, source, step)
  ) CHARACTER SET utf8mb4`,
  // Every step towards a sale, by device, app and plate type (Admin → Insights).
  `CREATE TABLE IF NOT EXISTS funnel_detail (
    day DATE NOT NULL,
    step VARCHAR(20) NOT NULL,
    device VARCHAR(10) NOT NULL,
    app VARCHAR(12) NOT NULL,
    kind VARCHAR(10) NOT NULL,
    count INT NOT NULL DEFAULT 0,
    PRIMARY KEY (day, step, device, app, kind)
  ) CHARACTER SET utf8mb4`,
  // Money paid for ads (Admin → Money), typed in from the TikTok and Google
  // bills: what came off the card, VAT included (pence).
  `CREATE TABLE IF NOT EXISTS ad_spend (
    id INT AUTO_INCREMENT PRIMARY KEY,
    day DATE NOT NULL,
    platform VARCHAR(20) NOT NULL,
    amount INT NOT NULL,
    note VARCHAR(200) NOT NULL DEFAULT '',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (day)
  ) CHARACTER SET utf8mb4`,
  // People who typed their email at checkout, so the ones who leave without
  // paying get one reminder (lib/checkout-leads).
  `CREATE TABLE IF NOT EXISTS checkout_leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(190) NOT NULL,
    name VARCHAR(190) NULL,
    phone VARCHAR(40) NULL,
    items TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    reminded_at DATETIME NULL,
    INDEX (email),
    INDEX (created_at)
  )`,
  // Basket: "What's stopping you today?" One count per reason per day.
  `CREATE TABLE IF NOT EXISTS leave_reasons (
    day DATE NOT NULL,
    reason VARCHAR(20) NOT NULL,
    count INT NOT NULL DEFAULT 0,
    PRIMARY KEY (day, reason)
  )`,
  // Admin → Plate maker: the shop's road-legal font file (one row) and a
  // record of every plate sent to the printer.
  `CREATE TABLE IF NOT EXISTS plate_font (
    id TINYINT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    data MEDIUMBLOB NOT NULL,
    saved_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS plates_made (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reg VARCHAR(20) NOT NULL,
    kind VARCHAR(10) NOT NULL,
    size VARCHAR(40) NOT NULL,
    side VARCHAR(10) NOT NULL,
    order_ref VARCHAR(30) NULL,
    made_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (order_ref)
  ) CHARACTER SET utf8mb4`,
  // Private registrations people want to sell or have valued (lib/listings).
  // Only ones the shop marks "listed" show on the website.
  `CREATE TABLE IF NOT EXISTS plate_listings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reg VARCHAR(10) NOT NULL,
    wants VARCHAR(10) NOT NULL DEFAULT 'sell',
    asking INT NULL,
    price INT NULL,
    held_on VARCHAR(20) NOT NULL DEFAULT 'vehicle',
    name VARCHAR(190) NOT NULL,
    email VARCHAR(190) NOT NULL,
    phone VARCHAR(40) NULL,
    notes TEXT NULL,
    status VARCHAR(10) NOT NULL DEFAULT 'pending',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (status),
    INDEX (created_at)
  )`,
  // Registrations customers ask us to find and buy for them (lib/reg-requests).
  `CREATE TABLE IF NOT EXISTS reg_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reg VARCHAR(20) NOT NULL,
    name VARCHAR(190) NOT NULL,
    email VARCHAR(190) NOT NULL,
    phone VARCHAR(40) NULL,
    budget VARCHAR(40) NULL,
    notes TEXT NULL,
    status VARCHAR(10) NOT NULL DEFAULT 'new',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (status),
    INDEX (created_at)
  )`,
  `CREATE TABLE IF NOT EXISTS weekly_reports (
    week CHAR(10) PRIMARY KEY,
    sent_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) CHARACTER SET utf8mb4`,
  // The welcome offer advertised in the banner, added once when the table is
  // new (so it stays deleted if the shop removes it).
  `INSERT INTO discount_codes (code, title, kind, value, first_order_only)
   SELECT 'WELCOME10', '10% off your first order', 'percent', 10, 1 FROM DUAL
   WHERE NOT EXISTS (SELECT 1 FROM discount_codes)`,
];

// Columns added after the first launch, so existing databases get them too.
const addedColumns: [table: string, column: string, definition: string][] = [
  // Plate maker record: who the plate was for, and that their documents were seen.
  ["plates_made", "customer", "VARCHAR(120) NULL"],
  ["plates_made", "address", "VARCHAR(255) NULL"],
  ["plates_made", "docs_seen", "TINYINT NOT NULL DEFAULT 0"],
  ["plates_made", "copies", "TINYINT NOT NULL DEFAULT 1"],
  ["orders", "discount_code", "VARCHAR(40) NULL"],
  ["orders", "discount", "INT NOT NULL DEFAULT 0"],
  // Advert cookies from checkout, kept only if the customer accepted them.
  ["orders", "ad_tracking", "TEXT NULL"],
  // Secret for the "complete your order" link in the checkout reminder email.
  ["orders", "resume_token", "CHAR(32) NULL"],
  // Parcel tracking, added when the order is dispatched.
  ["orders", "tracking_number", "VARCHAR(40) NULL"],
  ["orders", "tracking_carrier", "VARCHAR(20) NULL"],
  // Packlink draft shipment made for the order, or why sending it failed.
  ["orders", "packlink_ref", "VARCHAR(40) NULL"],
  ["orders", "packlink_error", "VARCHAR(500) NULL"],
  // What Packlink charged for the label (pence, with VAT), saved once it's bought.
  ["orders", "packlink_cost", "INT NULL"],
  // Where a review came from when it wasn't written on this website (e.g. "old_site").
  ["reviews", "source", "VARCHAR(20) NULL"],
  // Free delivery offered in the checkout reminder email, until this time.
  ["orders", "free_delivery_until", "DATETIME NULL"],
  // When the courier delivered it (from Packlink, or marked by the shop).
  ["orders", "delivered_at", "DATETIME NULL"],
  // Where the customer came from (see lib/sources.ts), if they accepted cookies.
  ["orders", "source", "VARCHAR(20) NULL"],
  // The customer account that listed a private plate for sale (Sell & Value).
  ["plate_listings", "user_id", "INT NULL"],
  // What the shop paid to post an order itself (not through Packlink), in pence.
  ["orders", "postage_cost", "INT NULL"],
  // Admin sessions remember which admin password they were made with, so
  // changing ADMIN_PASSWORD signs every admin device out.
  ["sessions", "pw_fp", "CHAR(16) NULL"],
  // Where the order is posted (two-letter country code; GB for the UK).
  ["orders", "country", "VARCHAR(2) NOT NULL DEFAULT 'GB'"],
  // The checkout-leaver email's offer (free delivery + free show plate), 24 hours.
  ["checkout_leads", "offer_token", "CHAR(32) NULL"],
  ["checkout_leads", "offer_until", "DATETIME NULL"],
  ["checkout_leads", "offer_used_at", "DATETIME NULL"],
  // Second (1 day) and third (3 days) basket reminders, and "stop these".
  ["checkout_leads", "reminded2_at", "DATETIME NULL"],
  ["checkout_leads", "reminded3_at", "DATETIME NULL"],
  ["checkout_leads", "stopped_at", "DATETIME NULL"],
  // Shop-only note and tags on an order.
  // What the customer typed when uploading, kept so an upload that matches
  // no order (order_id 0) is still saved and can be attached by the shop.
  ["documents", "ref_typed", "VARCHAR(40) NULL"],
  ["documents", "email_typed", "VARCHAR(190) NULL"],
  ["orders", "admin_note", "TEXT NULL"],
  // What the customer wrote in "Notes for us" at checkout.
  ["orders", "customer_note", "TEXT NULL"],
  ["orders", "admin_tags", "VARCHAR(160) NULL"],
];

async function ensureSchema() {
  ready ??= (async () => {
    const p = getPool();
    for (const sql of schema) await p.query(sql);
    for (const [table, column, definition] of addedColumns) {
      const [rows] = await p.query(
        "SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?",
        [table, column],
      );
      if (!(rows as unknown[]).length) await p.query(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
    }
  })().catch((err) => {
    ready = null;
    throw err;
  });
  return ready;
}

// An array value becomes a list, e.g. "IN (?)" with [1, 2, 3].
type Params = (string | number | boolean | Date | Buffer | null | (string | number)[])[];

export async function query<T = mysql.RowDataPacket>(sql: string, params: Params = []) {
  await ensureSchema();
  const [rows] = await getPool().query(sql, params);
  return rows as T[];
}

export async function execute(sql: string, params: Params = []) {
  await ensureSchema();
  const [result] = await getPool().query(sql, params);
  return result as mysql.ResultSetHeader;
}
