import { currentSeason } from "@/lib/seasonal";
import { isLiveSaleOn, liveSale, site } from "@/lib/site";

// The banner for TikTok LIVE Studio (Add source → window/screen capture, or a
// browser source): the offer, the code and a countdown, moving on its own.
// A plain page with no site header, so it can sit over the camera.
// TikTok covers the bottom of the screen with comments, so it sits near the
// top by default (?pos=bottom to move it). ?bg=green gives a green background for "chroma key" if the app has it.
export function GET(req: Request) {
  const url = new URL(req.url);
  const top = url.searchParams.get("pos") !== "bottom";
  const bg = url.searchParams.get("bg") === "green" ? "#00ff00" : "transparent";
  const sale = Boolean(liveSale && isLiveSaleOn());
  const code = liveSale?.code ?? "";
  // The countdown is how long the live has left: 2 hours from when the banner
  // loads (?mins=90 for another length). Refreshing the banner starts it again.
  const mins = Math.min(600, Math.max(5, Number(url.searchParams.get("mins")) || 120));
  // The loud look (default): a red flashing "deal" strip so anyone joining sees
  // the offer at once. ?style=calm gives the plain gold banner.
  // ?style=clean: nothing that sends viewers off TikTok to buy (no website,
  // no "link in bio", no "order at"), to stay inside TikTok's LIVE rules.
  const clean = url.searchParams.get("style") === "clean";
  const loud = url.searchParams.get("style") !== "calm";
  const pct = currentSeason().percent;
  // The Boxing Day sale (lib/seasonal) puts its name on the banner while it runs.
  const boxing = currentSeason().name === "Boxing Day";
  const deal = boxing ? `BOXING DAY SALE: ${pct}% OFF EVERYTHING` : `${pct}% OFF NOW`;
  const cleanLines = [
    boxing ? `🎁 BOXING DAY SALE: ${pct}% OFF everything` : "",
    sale ? "🎁 FREE show plate with any 3D or 4D pair" : "",
    "🔨 Making number plates LIVE",
    "✨ 3D gel · 4D · hex · show plates",
    boxing ? "✨ FREE surprise gift in every parcel" : "",
    "💬 Comment your name to see it on a plate",
    "❓ Ask me anything about plates",
    "✅ DVLA registered number plate supplier",
  ].filter(Boolean);
  const lines = clean ? cleanLines : [
    boxing ? `🎁 BOXING DAY SALE: <b>${pct}% OFF</b> everything` : "",
    sale ? "🎁 FREE show plate with any 3D or 4D pair" : "🎁 FREE surprise gift in every order",
    code ? `💷 ${currentSeason().percent}% OFF with code <b>${code}</b>` : "",
    `👉 Order at <b>${site.url.replace(/^https?:\/\//, "")}</b> · link in bio`,
    "⚡ Ordered before 2pm? Dispatched same day",
    "✅ DVLA registered number plate supplier",
  ].filter(Boolean);
  // ?part=strip: one thin moving line of text that fills the whole page, for
  // a second Link source (custom resolution 1080 × 150) placed lower down.
  if (url.searchParams.get("part") === "strip") {
    const words = (clean ? [`🚨 ${deal}`, ...cleanLines, "❤️ Tap the screen and follow for more"] : [
      code ? `🚨 ${deal} with code ${code}` : "",
      "🔥 3D gel · 4D · hex · road-legal &amp; show plates",
      sale ? "🎁 FREE show plate with any 3D/4D pair" : "",
      `👉 GO NOW: ${site.url.replace(/^https?:\/\//, "")} · link in bio`,
      code ? `⏰ Don't miss it: get your ${pct}% off before it's gone` : "",
      "⚡ Order before 2pm, dispatched same day",
    ]).filter(Boolean).join("&nbsp;&nbsp;&nbsp;★&nbsp;&nbsp;&nbsp;") + "&nbsp;&nbsp;&nbsp;★&nbsp;&nbsp;&nbsp;";
    const page = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>PlatedUp LIVE strip</title>
<style>*{margin:0}html,body{height:100%;overflow:hidden;background:${bg}}
.s{height:100%;display:flex;align-items:center;overflow:hidden;background:linear-gradient(90deg,#141008,#2a2112);border-top:.6vh solid #ffe45c;border-bottom:.6vh solid #ffe45c;box-sizing:border-box}
.t{display:flex;white-space:nowrap;font:900 44vh "Arial Black",Arial,sans-serif;color:#fff;animation:m 28s linear infinite}
.t span{padding:0}@keyframes m{to{transform:translateX(-50%)}}</style></head><body><div class="s"><div class="t"><span>${words}</span><span>${words}</span></div></div></body></html>`;
    return new Response(page, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
  }
  const alarmSub = [sale ? "+ FREE show plate with any 3D/4D pair" : "", clean ? "" : `code ${code}`].filter(Boolean).join(" · ");
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>PlatedUp LIVE banner</title>
<style>
*{box-sizing:border-box;margin:0}
html,body{background:${bg};height:100%;font-family:"Arial Black",Arial,Helvetica,sans-serif;font-weight:900;overflow:hidden}
.wrap{position:fixed;left:3vw;right:3vw;${top ? "top:15vh" : "bottom:3vh"};display:grid;gap:1.4vh}
.top{min-width:0;display:flex;align-items:center;justify-content:space-between;gap:2vw}
.logo{white-space:nowrap;background:linear-gradient(135deg,#f7e08a,#c9a227 45%,#fff2b0 60%,#b8901f);border:.5vh solid #111;border-radius:1.2vh;padding:.3vh 1.6vw;font-size:2.2vh;color:#111;letter-spacing:.04em;box-shadow:0 1vh 3vh rgba(0,0,0,.4)}
.live{white-space:nowrap;background:#fe2c55;color:#fff;border-radius:99px;padding:.7vh 2vw;font-size:1.9vh;animation:pulse 1.4s infinite}
.bar{position:relative;overflow:hidden;background:linear-gradient(90deg,#141008,#2a2112);border:.4vh solid #c9a227;border-radius:2vh;height:11vh;box-shadow:0 1vh 4vh rgba(0,0,0,.5)}
.bar::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,240,180,.35) 50%,transparent 70%);transform:translateX(-100%);animation:shine 3.5s infinite}
.msg{position:absolute;inset:0;font-size:3.4vh !important;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 3vw;color:#fff;font-size:4vh;opacity:0;transform:translateY(60%);transition:all .6s}
.msg.on{opacity:1;transform:none}
.msg b{color:#f7d65a}
.count{white-space:nowrap;background:rgba(0,0,0,.75);color:#fff;border-radius:99px;padding:.7vh 2vw;font-family:Arial,sans-serif;font-weight:700;font-size:1.9vh}
.count b{color:#f7d65a;font-variant-numeric:tabular-nums}
.alarm{display:flex;align-items:center;justify-content:center;gap:2vw;background:#e10600;color:#fff;border:.5vh solid #fff;border-radius:2vh;padding:1.2vh 2vw;font-size:4.6vh;line-height:1.05;text-align:center;box-shadow:0 0 4vh rgba(225,6,0,.9);animation:flash .9s infinite}
.alarm small{display:block;font-size:2.6vh;color:#ffe45c}
.siren{font-size:5vh;animation:spin 1s infinite}
.loud .bar{border-color:#ffe45c}
.loud .count{background:#e10600;font-size:1.9vh;padding:.7vh 2vw;animation:pulse 1s infinite}
.loud .count b{color:#ffe45c}
@keyframes flash{0%,100%{background:#e10600;transform:scale(1)}50%{background:#ff3b1f;transform:scale(1.03)}}
@keyframes spin{0%,100%{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}
@keyframes pulse{50%{transform:scale(1.08)}}
@keyframes shine{60%,100%{transform:translateX(100%)}}
</style></head><body>
<div class="wrap${loud ? " loud" : ""}">
  ${loud && code ? `<div class="alarm"><span class="siren">🚨</span><span>${deal}<small>${alarmSub}</small></span><span class="siren">🚨</span></div>` : ""}
  <div class="bar">${lines.map((l, i) => `<div class="msg${i === 0 ? " on" : ""}"><span>${l}</span></div>`).join("")}</div>
  <div class="top"><div class="live">● LIVE NOW</div><div class="logo">PLATEDUP</div><div class="count" id="cw">Ends in <b id="c"></b></div></div>
</div>
<script>
var m=document.querySelectorAll(".msg"),i=0;
setInterval(function(){m[i].classList.remove("on");i=(i+1)%m.length;m[i].classList.add("on")},4000);
var e=Date.now()+${mins}*60000,c=document.getElementById("c"),cw=document.getElementById("cw");
function t(){var s=Math.max(0,Math.floor((e-Date.now())/1000));if(!s){cw.textContent="Ending soon";return}var d=Math.floor(s/86400),h=Math.floor(s%86400/3600),mi=Math.floor(s%3600/60),se=s%60;
c.textContent=(d?d+"d ":"")+h+"h "+("0"+mi).slice(-2)+"m "+("0"+se).slice(-2)+"s"}
t();setInterval(t,1000);
</script></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}
