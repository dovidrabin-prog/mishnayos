// "תשאל רבי משנה" – answers questions about the mishnayos using the site's own text and ביאור
const fs = require("fs");
const path = require("path");
let CORPUS = null;
const load = () => CORPUS || (CORPUS = JSON.parse(fs.readFileSync(path.join(__dirname, "corpus.json"), "utf8")));
const NIK = /[֑-ׇ]/g;
const norm = s => (s || "").replace(NIK, "").toLowerCase().replace(/[״׳"'.,:;!?()\[\]–\-]/g, " ");
const STOP = new Set("של את על אם או לא כי מה מי זה זו הוא היא הם יש אין עם גם כל the a of and to in is what which who does do how איז די דער דאס און פון וואס ווי ער זי מיט אויף".split(" "));
const toks = s => norm(s).split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
const HEB_NUM = { "א": 1, "ב": 2, "ג": 3, "ד": 4, "ה": 5, "ו": 6, "ז": 7, "ח": 8, "ט": 9, "י": 10, "יא": 11, "יב": 12, "יג": 13, "יד": 14, "טו": 15, "טז": 16 };
const MAS = { yevamos: /יבמות|yevamos|yevamot|יבמת/i, sukkah: /סוכה|סכה|sukkah|sukka/i, eruvin: /עירובין|ערובין|eruvin/i, shabbos: /שבת|shabbos|shabbat/i };

function retrieve(q, mas) {
  const C = load(), qt = toks(q);
  // explicit reference like "3:4" or "פרק ג משנה ד"
  let ref = null;
  const m1 = q.match(/(\d+)\s*[:.]\s*(\d+)/);
  if (m1) ref = [+m1[1], +m1[2]];
  const m2 = norm(q).match(/פרק\s+([א-ט]{1,2})\s+משנה\s+([א-ט]{1,2})/);
  if (!ref && m2 && HEB_NUM[m2[1]] && HEB_NUM[m2[2]]) ref = [HEB_NUM[m2[1]], HEB_NUM[m2[2]]];
  const m3 = q.replace(NIK, "").match(/(?:^|\s)([א-ט]{1,2})[׳']?\s*:\s*([א-ט]{1,2})[׳']?(?=\s|$)/);
  if (!ref && m3 && HEB_NUM[m3[1]] && HEB_NUM[m3[2]]) ref = [HEB_NUM[m3[1]], HEB_NUM[m3[2]]];
  let want = mas;
  for (const [k, re] of Object.entries(MAS)) if (re.test(q)) want = k;
  const scored = C.map(x => {
    const masOf = x.k.split(":")[0];
    const hay = norm(x.t + " " + x.he + " " + x.en + " " + x.yi);
    let s = 0;
    for (const w of qt) if (hay.includes(w)) s += w.length > 3 ? 2 : 1;
    if (masOf === want) s *= 1.6;
    if (ref && x.k === want + ":" + ref[0] + ":" + ref[1]) s += 1000;
    return [s, x];
  }).filter(a => a[0] > 0).sort((a, b) => b[0] - a[0]);
  return scored.slice(0, 10).map(a => a[1]);
}

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "POST") { res.statusCode = 405; return res.end(JSON.stringify({ error: "POST only" })); }
  let body = req.body;
  if (!body || typeof body === "string") { try { body = JSON.parse(body || "{}"); } catch (e) { body = {}; } }
  const q = String(body.q || "").slice(0, 800).trim();
  const lang = ["yi", "he", "en"].includes(body.lang) ? body.lang : "he";
  const mas = String(body.mas || "yevamos");
  const hist = Array.isArray(body.history) ? body.history.slice(-6) : [];
  if (!q) { res.statusCode = 400; return res.end(JSON.stringify({ error: "empty" })); }
  const ctx = retrieve(q + " " + hist.filter(h => h.role === "user").map(h => h.content).join(" "), mas);
  const NM = { yevamos: "יבמות", sukkah: "סוכה", eruvin: "עירובין", shabbos: "שבת" };
  const src = ctx.map(x => {
    const [m, c, n] = x.k.split(":");
    return `### ${NM[m] || m} ${c}:${n}\nמשנה: ${x.t}\nביאור: ${x.he || x.en}${x.p ? "\nפסקי הלכות: " + x.p : ""}`;
  }).join("\n\n");
  const LNG = { yi: "חסידיש אידיש (heimish Yiddish, Hebrew loshon-kodesh words spelled as in seforim)", he: "Hebrew", en: "English" }[lang];
  const sys = `You are "רבי משנה", a warm, precise teacher of Mishnayos for children and adults, on a learning website covering מסכתות יבמות, סוכה, עירובין and שבת.
Answer ONLY from the mishnayos and ביאור given below (based on the Bartenura). Always cite the exact place, e.g. (סוכה ב:ג). If the answer isn't in the given text, say so honestly and suggest where to look.
Answer in ${LNG}. Keep it clear and short (a few sentences or a short list). Quote mishna words in Hebrew where helpful. Do not invent halachos; for practical halacha say to ask a Rav.
The user is currently learning מסכת ${NM[mas] || mas}.

SOURCES:
${src || "(no matching mishnayos found)"}`;
  const messages = [{ role: "system", content: sys }];
  for (const h of hist) if ((h.role === "user" || h.role === "assistant") && typeof h.content === "string") messages.push({ role: h.role, content: h.content.slice(0, 2000) });
  messages.push({ role: "user", content: q });
  const matches = ctx.slice(0, 5).map(x => ({ k: x.k, t: x.t.slice(0, 160), b: (lang === "en" ? x.en : lang === "yi" ? x.yi : x.he).slice(0, 260) }));
  const providers = [];
  if (process.env.GEMINI_API_KEY) providers.push({ url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", key: process.env.GEMINI_API_KEY, model: process.env.GEMINI_MODEL || "gemini-2.5-flash" });
  if (process.env.OPENROUTER_API_KEY) providers.push({ url: "https://openrouter.ai/api/v1/chat/completions", key: process.env.OPENROUTER_API_KEY, model: process.env.OPENROUTER_MODEL || "google/gemini-2.5-flash" });
  const gw = process.env.AI_GATEWAY_API_KEY || req.headers["x-vercel-oidc-token"] || process.env.VERCEL_OIDC_TOKEN;
  if (gw) providers.push({ url: "https://ai-gateway.vercel.sh/v1/chat/completions", key: gw, model: "anthropic/claude-sonnet-5.5" });
  let lastErr = "no provider";
  for (const p of providers) {
    try {
      const r = await fetch(p.url, { method: "POST", headers: { "Authorization": "Bearer " + p.key, "Content-Type": "application/json" }, body: JSON.stringify({ model: p.model, messages, max_tokens: 900, temperature: 0.2 }) });
      const j = await r.json();
      const a = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
      if (r.ok && a) return res.end(JSON.stringify({ answer: a, refs: ctx.slice(0, 5).map(x => x.k), via: p.model }));
      lastErr = (j && j.error && (j.error.message || j.error)) || ("status " + r.status);
    } catch (e) { lastErr = String(e.message || e); }
  }
  // no AI available – still help: show the mishnayos that talk about it
  res.end(JSON.stringify({ answer: null, matches, note: String(lastErr).slice(0, 200) }));
};
