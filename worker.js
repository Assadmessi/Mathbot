export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() });
    }

    const url = new URL(request.url);
    if (url.pathname !== "/api/chat") {
      return json({ error: "Not found" }, 404);
    }

    if (!env.AI || typeof env.AI.run !== "function") {
      return json(
        {
          error:
            "Workers AI binding is missing. Add an AI binding named AI in Cloudflare or set ai.binding to AI in wrangler.jsonc, then redeploy."
        },
        500
      );
    }

    try {
      const { messages = [], mode = "teaching" } = await request.json();

      const systemPrompt =
        mode === "teaching"
          ? "You are MathBot, a friendly AI teaching assistant focused on math and JavaScript. Explain clearly, step by step, keep it beginner-friendly, and always include one mini practice task at the end."
          : "You are a helpful AI assistant.";

      const aiMessages = [
        { role: "system", content: systemPrompt },
        ...messages
          .filter((message) => message.role !== "system")
          .map((message) => ({
            role:
              message.role === "assistant"
                ? "assistant"
                : message.role === "user"
                  ? "user"
                  : "user",
            content: message.content
          }))
      ];

      const aiResult = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: aiMessages,
        max_tokens: 700,
        temperature: 0.6
      });

      const reply =
        aiResult.response ||
        aiResult.result?.response ||
        "I could not generate a teaching response right now.";

      return json({ reply }, 200);
    } catch (error) {
      return json({ error: error.message || "Unexpected error" }, 500);
    }
  }
};

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders()
    }
  });
}
