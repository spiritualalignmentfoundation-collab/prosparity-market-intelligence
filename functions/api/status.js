export async function onRequestGet() {
  return new Response(JSON.stringify({
    product: "Prosparity Market Intelligence",
    mode: "public-demo",
    markets: ["NIFTY 50", "BANKNIFTY", "SENSEX"],
    horizons: ["15m", "30m", "60m", "daily"],
    liveDataConnected: false,
    note: "No live prices or predictions are served by this starter."
  }), {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}
