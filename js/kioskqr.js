/* global QRCode */
// Kiosk only: a permanent QR code in a corner ("Take the app on your phone"). It follows what the visitor is
// looking at: on the home, their work hub, size and rent/buy; elsewhere, the page itself (see share.js).
import { h } from "./dom.js";

export function createKioskQr({ getUrl, getTitle }) {
  if (typeof QRCode === "undefined") return null; // CDN unavailable: no QR rather than a broken box
  const box = h("aside", "lm-kqr");
  box.setAttribute("aria-label", getTitle());
  const code = h("div", "lm-kqr-code");
  const txt = h("p", "lm-kqr-txt");
  box.append(code, txt);
  document.body.append(box);
  let shown = "";
  let qr = null;
  function update() {
    const url = getUrl();
    const title = getTitle();
    if (txt.textContent !== title) { txt.textContent = title; box.setAttribute("aria-label", title); }
    if (url === shown) return;
    shown = url;
    try {
      if (!qr) qr = new QRCode(code, { text: url, width: 112, height: 112, colorDark: "#030649", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M });
      else qr.makeCode(url);
      code.title = url;
    } catch (err) { console.warn("kiosk QR unavailable", err); }
  }
  update();
  setInterval(update, 1500);
  return { update };
}
