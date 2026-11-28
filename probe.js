import orig from "./_worker.js";

export default {
  async fetch(request, env, ctx) {
    try {
      return await orig.fetch(request, env, ctx);
    } catch (e) {
      const text = "PROBE-THROW\n" + (e && e.name ? e.name : "Error") + ": " + (e && e.message ? e.message : String(e)) + "\n" + (e && e.stack ? e.stack : "(no stack)");
      return new Response(text, { status: 599, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
  }
};
