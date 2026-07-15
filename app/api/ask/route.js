// This file lives at app/api/ask/route.js — Next.js automatically turns it
// into an endpoint reachable at /api/ask. Code here runs on the SERVER only,
// so the API key never reaches the browser.

const OPENAI_MODEL = "gpt-4o-mini";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const query = formData.get("query") || "";
    const files = formData.getAll("files"); // array of File objects (may be empty)

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return Response.json(
        {
          error:
            "OPENAI_API_KEY is not set. Add it to .env.local and restart the dev server.",
        },
        { status: 500 }
      );
    }

    // Chat Completions expects a "content" array on the user message:
    // one part for the text, and one part per image (as a base64 data URL).
    const content = [];

    if (query) {
      content.push({ type: "text", text: query });
    }

    for (const file of files) {
      // NOTE: only images are supported right now. PDF/DOCX text-extraction
      // support was removed temporarily due to a bundler/library conflict —
      // revisit this once there's time to debug it properly.
      if (file.type.startsWith("image/")) {
        const arrayBuffer = await file.arrayBuffer();
        const base64Data = Buffer.from(arrayBuffer).toString("base64");

        content.push({
          type: "image_url",
          image_url: { url: `data:${file.type};base64,${base64Data}` },
        });
      }
    }

    if (content.length === 0) {
      return Response.json(
        { error: "No query or supported files provided." },
        { status: 400 }
      );
    }

    const openaiResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          messages: [{ role: "user", content }],
        }),
      }
    );

    if (!openaiResponse.ok) {
      const errorBody = await openaiResponse.text();
      console.error("OpenAI API error:", errorBody);
      return Response.json(
        { error: "OpenAI API request failed. Check server logs for details." },
        { status: 502 }
      );
    }

    const data = await openaiResponse.json();
    const answer =
      data.choices?.[0]?.message?.content || "OpenAI didn't return a response.";

    return Response.json({ answer });
  } catch (err) {
    console.error("Error in /api/ask:", err);
    return Response.json(
      { error: "Something went wrong on the server." },
      { status: 500 }
    );
  }
}