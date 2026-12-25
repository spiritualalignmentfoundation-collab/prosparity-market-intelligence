const state = { market: "NIFTY 50", time: "15m" };
const horizons = { "15m":"15 minutes", "30m":"30 minutes", "60m":"60 minutes", "daily":"Full trading day" };
const marketInfo = {
  "NIFTY 50": { exchange:"NSE", sample: "—" },
  "BANKNIFTY": { exchange:"NSE", sample: "—" },
  "SENSEX": { exchange:"BSE", sample: "—" }
};
// Deliberately no fabricated market prices or probability values are generated.
function selectMarket(market) {
  state.market = market;
  document.querySelectorAll("[data-market]").forEach(b => b.classList.toggle("selected", b.dataset.market === market));
  document.getElementById("marketName").textContent = market;
  document.getElementById("marketSub").textContent = `${marketInfo[market].exchange} · Index analytics`;
  clearDisplay();
  drawChart();
}
function selectTime(time) {
  state.time = time;
  document.querySelectorAll("[data-time]").forEach(b => b.classList.toggle("selected", b.dataset.time === time));
  document.getElementById("horizonLabel").textContent = horizons[time];
  clearDisplay();
  drawChart();
}
function clearDisplay() {
  ["upPct","downPct","quietPct","bigPct"].forEach(id => document.getElementById(id).textContent = "--%");
  ["upBar","downBar","quietBar","bigBar"].forEach(id => document.getElementById(id).style.width = "0%");
  ["price","lowRange","midRange","highRange","expectedMove"].forEach(id => document.getElementById(id).textContent = "--");
  document.getElementById("change").textContent = "Not connected";
  document.getElementById("energy").textContent = "Not calculated";
  document.getElementById("volatility").textContent = "Not connected";
}
document.querySelectorAll("[data-market]").forEach(b => b.addEventListener("click", () => selectMarket(b.dataset.market)));
document.querySelectorAll("[data-time]").forEach(b => b.addEventListener("click", () => selectTime(b.dataset.time)));

function drawChart() {
  const canvas = document.getElementById("priceChart");
  const ctx = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = 170;
  canvas.width = w * ratio; canvas.height = h * ratio; ctx.scale(ratio, ratio);
  ctx.clearRect(0,0,w,h);
  ctx.strokeStyle = "#26364d"; ctx.lineWidth = 1;
  for(let i=1;i<4;i++){const y=i*h/4;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
  ctx.fillStyle="#71849d";ctx.font="9px DM Sans";ctx.fillText("Waiting for permitted market data",12,24);
  ctx.fillText(`${state.market} · ${horizons[state.time]}`,12,42);
}
window.addEventListener("resize", drawChart);
drawChart();
