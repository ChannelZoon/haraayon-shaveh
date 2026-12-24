export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: "AI is not configured yet" });

  const idea = String(req.body?.idea || "").slice(0, 300);
  const category = String(req.body?.category || "").slice(0, 80);
  const notes = String(req.body?.notes || "").slice(0, 1500);
  const answers = String(req.body?.answers || "").slice(0, 4000);
  const score = String(req.body?.score || "").slice(0, 10);
  const followup = String(req.body?.followup || "").slice(0, 1000);
  const previous = String(req.body?.previous || "").slice(0, 6000);
  if (!idea && !notes && !followup) return res.status(400).json({ error: "Missing idea" });

  const prompt = followup ? `אתה יועץ עסקי חד, כן ומעשי לנוער בישראל. המשתמש קיבל ניתוח עמוק על רעיון עסק ועכשיו שואל שאלת המשך. ענה בעברית פשוטה, ישיר ומכבד, ספציפי לרעיון ולניתוח הקודם. אם השאלה משנה את המסקנה, אמור זאת. אל תבטיח הצלחה.

רעיון: ${idea || "לא נכתב"}
תחום: ${category}
הערות חופשיות: ${notes || "אין"}
תשובות שאלון:
${answers}
הניתוח והשיחה עד עכשיו:
${previous}
שאלת המשתמש: ${followup}` : `אתה יועץ עסקי חד, כן ומעשי לנוער בישראל. נתח לעומק אם רעיון העסק באמת יכול לעבוד. היה ישיר וכנה, אבל מכבד ומעודד: בלי ללעוג, בלי להעליב ובלי לזלזל במשתמש. אל תבטיח הצלחה. אם ההצעה גרועה, מעורפלת או לא ריאלית, אמור זאת בבירור והסבר למה. התייחס במפורש להערות החופשיות, לא רק לתשובות השאלון.

רעיון: ${idea || "לא נכתב"}
תחום: ${category}
הערות חופשיות: ${notes || "אין"}
תשובות שאלון:
${answers}
ציון שאלון ראשוני: ${score}/100

כתוב בעברית פשוטה, בכותרות האלה בדיוק:
השורה התחתונה:
האם זה יכול לעבוד ולמה:
מי הלקוח ולמה שישלם:
מחיר, עלויות ורווח:
תחרות ומה יכול להרוג את הרעיון:
מה חסר במידע:
בדיקת ביקוש של 7 ימים:
ציון AI סופי: X/100

היה ספציפי לרעיון ולהערות. אם חסר מחיר או עלות, ציין זאת ואל תמציא מספרים כעובדה; אפשר לתת דוגמה מסומנת כהנחה.`;

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.35, maxOutputTokens: 1600 }
        })
      }
    );
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: "AI provider error", status: response.status, detail: String(data?.error?.message || "").slice(0, 300) });
    const analysis = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("\n").trim();
    if (!analysis) return res.status(502).json({ error: "Empty AI response" });
    return res.status(200).json({ analysis });
  } catch {
    return res.status(502).json({ error: "AI request failed" });
  }
}
