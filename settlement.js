// =====================================================
// VeloPay Merchant Settlement Configuration
// =====================================================
const MERCHANT_NAME = "[UPDATE YOUR NAME HERE]";
const SETTLEMENT_FEE_PERCENT = 1.5; // Task: update this on a feature branch!
const RELEASE_VERSION = "v1.1.0";

let batchNumber = 101;
let totalSettled = 500000;

document.getElementById("merchant-title").textContent = `Merchant: ${MERCHANT_NAME}`;
document.getElementById("fee-display").textContent = `${SETTLEMENT_FEE_PERCENT}%`;
document.getElementById("release-tag").textContent = `Release: ${RELEASE_VERSION}`;

document.getElementById("settle-btn").addEventListener("click", () => {
  const gross = 50000;
  const fee = Math.round((gross * SETTLEMENT_FEE_PERCENT) / 100);
  const net = gross - fee;

  batchNumber += 1;
  totalSettled += net;

  document.getElementById("settled-total").textContent = `₦${totalSettled.toLocaleString()}`;

  const item = document.createElement("div");
  item.className = "log-item";
  item.innerHTML = `<span class="ok">[SETTLED]</span> Batch #${batchNumber} — Gross: ₦${gross.toLocaleString()} | Fee (${SETTLEMENT_FEE_PERCENT}%): ₦${fee.toLocaleString()} | Net: ₦${net.toLocaleString()}`;
  document.getElementById("batch-log").prepend(item);
});
