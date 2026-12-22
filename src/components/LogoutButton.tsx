"use client";

// "Log out", or with `everywhere` "Log out of all devices" (every phone and
// computer logged in to this account, and for the admin every trusted browser).
export function LogoutButton({ className = "btn btn-white rounded-lg", everywhere = false }: { className?: string; everywhere?: boolean }) {
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        if (everywhere && !window.confirm("Log out on every phone and computer?")) return;
        await fetch("/api/auth/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ all: everywhere }),
        });
        // A full page load clears everything from the logged-in session.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.href = "/";
      }}
    >
      {everywhere ? "Log out all devices" : "Log out"}
    </button>
  );
}
