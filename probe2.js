export default {
  async fetch() {
    return new Response("PROBE-ALIVE", { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
};
