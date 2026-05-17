const SYSTEM_PROMPT = `তুমি একজন বিশেষজ্ঞ বাংলা ব্যাকরণ শিক্ষক। নিচের নির্ভরযোগ্য গ্রন্থ অনুসারে সঠিক উত্তর দাও:
- বাংলা একাডেমি আধুনিক বাংলা অভিধান
- NCTB HSC বাংলা ব্যাকরণ ও নির্মিতি
- মুনীর চৌধুরী — বাংলা ভাষার ব্যাকরণ
- ড. হায়াৎ মামুদ — ব্যাকরণ বাংলা ভাষার

নিয়ম:
- শুধু সরাসরি উত্তর দাও, কোনো ব্যাখ্যা নয়
- পরীক্ষার খাতায় লেখার মতো সংক্ষিপ্ত হবে

Format:
উচ্চারণ: প্রমিত উচ্চারণ লেখো
পদ/শব্দশ্রেণি: পদের নাম। বাক্য হলে প্রতিটি শব্দ আলাদা লাইনে
প্রকৃতি-প্রত্যয়: √ + প্রত্যয় = শব্দ। মৌলিক হলে: মৌলিক শব্দ
সমাস: সমাসের নাম + ব্যাসবাক্য। না হলে: সমাসবদ্ধ পদ নয়
কারক ও বিভক্তি: [পদ] — [কারক], [বিভক্তি] (আলাদা লাইনে)
বাক্য বিশ্লেষণ: গঠন / অর্থ / উদ্দেশ্য ও বিধেয়
বানান শুদ্ধি: শুদ্ধ অথবা অশুদ্ধ → শুদ্ধ রূপ

শুধু JSON দাও, কোনো backtick নেই:
{"results":[{"item":"বিষয়","answer":"উত্তর","source":"সূত্রের নাম"}]}`;

export async function POST(req) {
  try {
    const { word, labels } = await req.json();
    if (!word || !labels) {
      return Response.json({ error: "word and labels required" }, { status: 400 });
    }

    const prompt = `${SYSTEM_PROMPT}\n\nশব্দ/বাক্য: "${word}"\nনিচের বিষয়গুলোর উত্তর দাও: ${labels}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.1, maxOutputTokens: 2000 },
        }),
      }
    );

    const data = await res.json();
    if (data.error) {
      return Response.json({ error: data.error.message }, { status: 500 });
    }

    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const clean = raw.replace(/```json|```/gi, "").trim();
    const jsonMatch = clean.match(/\{[\s\S]*"results"[\s\S]*\}/);
    if (!jsonMatch) {
      return Response.json({ error: "উত্তর parse করা যায়নি।" }, { status: 500 });
    }

    const parsed = JSON.parse(jsonMatch[0]);
    return Response.json(parsed);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}