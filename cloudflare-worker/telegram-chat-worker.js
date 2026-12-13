/**
 * Two-Way Telegram Live Chat Worker for alirezafarshchi.ir (Free Cloudflare Worker)
 * Supports both alirezafarshchi.ir and www.alirezafarshchi.ir, cache-free polling,
 * and instant delivery confirmation back in Telegram when you reply.
 */

const ALLOWED_ORIGINS = new Set([
  "https://alirezafarshchi.ir",
  "https://www.alirezafarshchi.ir",
]);

const POSTHOG_API_HOST = "eu.i.posthog.com";
const POSTHOG_ASSETS_HOST = "eu-assets.i.posthog.com";
const POSTHOG_PROXY_PREFIX = "/m";

function getCorsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : "https://alirezafarshchi.ir";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Cache-Control": "no-store, no-cache, must-revalidate",
  };
}

async function handlePostHogProxy(request, url) {
  const subPath = url.pathname.slice(POSTHOG_PROXY_PREFIX.length) || "/";
  const isAsset = subPath.startsWith("/static/") || subPath.startsWith("/array/");
  const targetHost = isAsset ? POSTHOG_ASSETS_HOST : POSTHOG_API_HOST;
  const targetUrl = `https://${targetHost}${subPath}${url.search}`;

  const headers = new Headers(request.headers);
  headers.set("Host", targetHost);
  headers.delete("cookie");
  const clientIp = request.headers.get("CF-Connecting-IP");
  if (clientIp && !headers.has("X-Forwarded-For")) {
    headers.set("X-Forwarded-For", clientIp);
  }

  const upstreamRes = await fetch(targetUrl, {
    method: request.method,
    headers,
    body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
  });

  const resHeaders = new Headers(upstreamRes.headers);
  const origin = request.headers.get("Origin") || "";
  if (ALLOWED_ORIGINS.has(origin)) {
    resHeaders.set("Access-Control-Allow-Origin", origin);
    resHeaders.set("Access-Control-Allow-Credentials", "true");
  }

  return new Response(upstreamRes.body, {
    status: upstreamRes.status,
    statusText: upstreamRes.statusText,
    headers: resHeaders,
  });
}

function json(request, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...getCorsHeaders(request), "Content-Type": "application/json" },
  });
}

async function sendTelegram(env, text, replyToMessageId = null) {
  const body = {
    chat_id: String(env.TELEGRAM_CHAT_ID || "").trim(),
    text,
  };
  if (replyToMessageId) body.reply_to_message_id = replyToMessageId;

  return fetch(`https://api.telegram.org/bot${String(env.TELEGRAM_BOT_TOKEN || "").trim()}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: getCorsHeaders(request) });
    }

    const url = new URL(request.url);

    // 0. PostHog EU Reverse Proxy (/m/* -> eu.i.posthog.com & eu-assets.i.posthog.com)
    if (url.pathname === POSTHOG_PROXY_PREFIX || url.pathname.startsWith(`${POSTHOG_PROXY_PREFIX}/`)) {
      return handlePostHogProxy(request, url);
    }

    // 0B. Real Grounded AI Portfolio Assistant (/api/ai -> Gemini / Groq grounded in live portfolio chunks)
    if (url.pathname === "/api/ai" && request.method === "POST") {
      if (!env.GEMINI_API_KEY && !env.GROQ_API_KEY) {
        return json(request, { fallback: true, reason: "No AI API key configured" }, 503);
      }
      try {
        const { question, lang, context } = await request.json();
        if (!question) return json(request, { error: "Missing question" }, 400);

        const ctxText = (Array.isArray(context) ? context : [])
          .map((c, i) => `[${i + 1}] ${c.title} (${c.url}): ${c.content}`)
          .join("\n");

        const systemPrompt =
          `You are the portfolio AI assistant for Alireza Mohammadzade Farshchi (Senior Product Designer).\n` +
          `Answer the visitor's question naturally, concisely, and accurately in ${lang === "fa" ? "Persian (Farsi)" : "English"} using ONLY the grounded portfolio context below.\n` +
          `Never invent facts or metrics not present in the context. When relevant, include clickable markdown links like [Title](/path/).\n\n` +
          `PORTFOLIO CONTEXT:\n${ctxText || "General portfolio overview: Senior Product Designer with 5+ years of experience at DeltaFX, Farano, IranServer, Made In Iran, and Part Software Group."}`;

        const errors = [];

        // Option 1: Gemini API (Flash-Lite first for <2s speed & complete untruncated answers)
        if (env.GEMINI_API_KEY) {
          const apiKey = String(env.GEMINI_API_KEY).trim();
          const models = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-flash-latest"];

          for (const model of models) {
            const geminiRes = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  systemInstruction: { parts: [{ text: systemPrompt }] },
                  contents: [{ role: "user", parts: [{ text: String(question).slice(0, 1200) }] }],
                  generationConfig: {
                    temperature: 0.4,
                    maxOutputTokens: 1600,
                    thinkingConfig: { thinkingBudget: 0 },
                  },
                }),
              }
            );

            if (geminiRes.ok) {
              const data = await geminiRes.json();
              const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
              if (answer) return json(request, { answer, model });
            } else {
              let msg = `HTTP ${geminiRes.status}`;
              try {
                const errJson = await geminiRes.json();
                msg = errJson?.error?.message || msg;
              } catch (_) {}
              errors.push({ model, status: geminiRes.status, msg });
              if (geminiRes.status === 400 || geminiRes.status === 403) break;
            }
          }
        }

        // Option 2: Groq API fallback (free Llama 3.3 70B — ultra-fast & works from all edge regions)
        if (env.GROQ_API_KEY) {
          const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${String(env.GROQ_API_KEY).trim()}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "llama-3.3-70b-versatile",
              messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: String(question).slice(0, 1200) },
              ],
              temperature: 0.4,
              max_tokens: 550,
            }),
          });
          if (groqRes.ok) {
            const gData = await groqRes.json();
            const answer = gData?.choices?.[0]?.message?.content?.trim();
            if (answer) return json(request, { answer, model: "llama-3.3-70b" });
          } else {
            errors.push({ model: "groq", status: groqRes.status });
          }
        }

        return json(request, { fallback: true, errors }, 502);
      } catch (err) {
        return json(request, { fallback: true, errors: [{ msg: String(err) }] }, 502);
      }
    }

    // 1. Visitor sends message -> Forward to Alireza's Telegram
    if (url.pathname === "/api/send" && request.method === "POST") {
      const { sessionId, sender, text, page } = await request.json();
      if (!sessionId || !text) return json(request, { error: "Missing fields" }, 400);

      const tgText =
        `💬 Portfolio Live Chat\n` +
        `From: ${sender || "Visitor"}\n` +
        `Page: ${page || "/"}\n` +
        `Session: [#${sessionId}]\n\n` +
        `${text}\n\n` +
        `(Reply to this message in Telegram to answer live on the website)`;

      const tgRes = await sendTelegram(env, tgText);
      if (!tgRes.ok) return json(request, { error: "Telegram delivery failed" }, 502);
      return json(request, { ok: true });
    }

    // 1B. Visitor requests access to a gated Full-View Figma file -> Store in CHAT_KV + notify Telegram
    if (url.pathname === "/api/figma-access-request" && request.method === "POST") {
      const { slug, projectTitle, name, email, note, lang } = await request.json();
      if (!slug || !name || !email) return json(request, { error: "Missing fields" }, 400);

      const reqId = `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      if (env.CHAT_KV) {
        await env.CHAT_KV.put(
          `figma_req:${reqId}`,
          JSON.stringify({ slug, projectTitle: projectTitle || slug, name, email, note: note || "", lang: lang === "fa" ? "fa" : "en", ts: Date.now() }),
          { expirationTtl: 86400 * 30 }
        );
      }

      const tgText =
        `🔐 درخواست دسترسی به فایل کامل فیگما\n` +
        `پروژه: ${projectTitle || slug}\n` +
        `نام: ${name}\n` +
        `ایمیل: ${email}\n` +
        (note ? `توضیح: ${note}\n` : "") +
        `شناسه: [#${reqId}]\n\n` +
        `برای تأیید و ارسال ایمیل دسترسی، روی همین پیام ریپلای کنید و بنویسید: تایید (یا approve)`;

      const tgRes = await sendTelegram(env, tgText);
      if (!tgRes.ok) return json(request, { error: "Telegram delivery failed" }, 502);
      return json(request, { ok: true, reqId });
    }

    // 2. Telegram Webhook -> Captures Alireza's Reply in Telegram (Live Chat OR Figma Access Approval)
    if (url.pathname === "/telegram-webhook" && request.method === "POST") {
      try {
        const update = await request.json();
        const msg = update?.message;
        const replyToText = msg?.reply_to_message?.text || "";
        const expectedChatId = String(env.TELEGRAM_CHAT_ID || "").trim();

        // 2A. Figma Access Approval reply ("تایید" / "approve")
        const reqMatch = replyToText.match(/#(req_[a-zA-Z0-9_-]+)/);
        if (reqMatch && msg?.text && String(msg.chat?.id) === expectedChatId) {
          const cmd = msg.text.trim().toLowerCase();
          if (cmd === "approve" || cmd === "تایید" || cmd === "تأیید" || cmd === "ok") {
            const reqData = env.CHAT_KV ? await env.CHAT_KV.get(`figma_req:${reqMatch[1]}`, "json") : null;
            if (!reqData) {
              await sendTelegram(env, "⚠️ درخواست پیدا نشد یا منقضی شده است.", msg.message_id);
              return new Response("OK", { status: 200 });
            }
            const accessCode = String(env.FIGMA_ACCESS_CODE || "GYP-2026-FLOW").trim();
            const unlockUrl = `https://alirezafarshchi.ir/${reqData.lang}/figma/${reqData.slug}/?key=${encodeURIComponent(accessCode)}`;

            if (env.RESEND_API_KEY) {
              const isFa = reqData.lang === "fa";
              const fromAddr = String(env.RESEND_FROM || "Alireza Farshchi <onboarding@resend.dev>").trim();
              const subject = isFa
                ? `لینک دسترسی به فایل کامل فیگما — ${reqData.projectTitle}`
                : `Full Figma Access Approved — ${reqData.projectTitle}`;
              const html = isFa
                ? `<div dir="rtl" style="font-family:Tahoma,sans-serif;line-height:1.8;color:#111;">
                    <p>سلام ${reqData.name} عزیز،</p>
                    <p>درخواست شما برای مشاهده نمای تمام‌صفحه فایل فیگما پروژه <strong>${reqData.projectTitle}</strong> تأیید شد.</p>
                    <p><a href="${unlockUrl}" style="display:inline-block;padding:12px 22px;background:#165EF6;color:#fff;text-decoration:none;border-radius:8px;font-weight:bold;">مشاهده فایل کامل فیگما</a></p>
                    <p style="font-size:13px;color:#555;">کد دسترسی شما: <code>${accessCode}</code></p>
                    <p>ارادتمند،<br/>علیرضا محمدزاده فرشچی</p>
                  </div>`
                : `<div style="font-family:Inter,Arial,sans-serif;line-height:1.7;color:#111;">
                    <p>Hi ${reqData.name},</p>
                    <p>Your request to view the full interactive Figma file for <strong>${reqData.projectTitle}</strong> has been approved.</p>
                    <p><a href="${unlockUrl}" style="display:inline-block;padding:12px 22px;background:#165EF6;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;">Open Full Figma View</a></p>
                    <p style="font-size:13px;color:#555;">Access code: <code>${accessCode}</code></p>
                    <p>Best,<br/>Alireza Mohammadzade Farshchi</p>
                  </div>`;

              const mailRes = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${String(env.RESEND_API_KEY).trim()}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ from: fromAddr, to: [reqData.email], subject, html }),
              });

              if (mailRes.ok) {
                await sendTelegram(env, `✅ ایمیل لینک دسترسی برای ${reqData.email} ارسال شد.`, msg.message_id);
              } else {
                await sendTelegram(env, `⚠️ خطا در ارسال ایمیل. لینک دستی برای ارسال به ${reqData.email}:\n${unlockUrl}`, msg.message_id);
              }
            } else {
              await sendTelegram(
                env,
                `✅ تأیید شد! (برای ارسال خودکار ایمیل، RESEND_API_KEY را در Worker ست کنید)\n\nلینک اختصاصی برای ارسال به ${reqData.email}:\n${unlockUrl}`,
                msg.message_id
              );
            }
            return new Response("OK", { status: 200 });
          }
        }

        // 2B. Regular Live Chat reply
        const match = replyToText.match(/#(af_[a-zA-Z0-9_-]+)/);

        if (match && msg?.text && String(msg.chat?.id) === expectedChatId) {
          if (!env.CHAT_KV) {
            await sendTelegram(env, "⚠️ خطا: CHAT_KV به این Worker متصل نیست.", msg.message_id);
            return new Response("OK", { status: 200 });
          }

          const sessionId = match[1];
          const key = `replies:${sessionId}`;
          const existing = (await env.CHAT_KV.get(key, "json")) || [];
          existing.push({
            id: String(msg.message_id),
            text: msg.text,
            ts: Date.now(),
          });
          await env.CHAT_KV.put(key, JSON.stringify(existing.slice(-30)), {
            expirationTtl: 86400 * 7,
          });

          await sendTelegram(env, "✅ پاسخ روی چت سایت ارسال شد.", msg.message_id);
        }
      } catch (err) {
        // Never return 500 to Telegram webhook so it doesn't retry endlessly
        return new Response("OK", { status: 200 });
      }
      return new Response("OK", { status: 200 });
    }

    // 3. Visitor polls for Alireza's Telegram replies (cache-free)
    if (url.pathname === "/api/messages" && request.method === "GET") {
      const sessionId = url.searchParams.get("session");
      if (!sessionId || !env.CHAT_KV) return json(request, { replies: [] });
      const replies = (await env.CHAT_KV.get(`replies:${sessionId}`, "json")) || [];
      return json(request, { replies });
    }

    return json(request, { status: "Portfolio Chat Worker Running", kvConnected: Boolean(env.CHAT_KV) });
  },
};
