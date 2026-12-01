import test from "node:test";
import assert from "node:assert/strict";
import { parseShareState, shareUrl } from "./share.js";

const BASE = "https://example.org/LM/";

test("parseShareState keeps only valid hub, size and tenure", () => {
  assert.deepEqual(parseShareState("?hub=belval&size=90&ten=buy&lang=fr"), { hub: "belval", size: 90, tenure: "buy" });
  assert.deepEqual(parseShareState("?hub=paris&size=75&ten=steal"), {});
  assert.deepEqual(parseShareState(""), {});
});

test("shareUrl: home carries the choices, other pages their hash", () => {
  assert.equal(shareUrl(BASE, { hash: "#/", hub: "kirchberg", size: 70, tenure: "rent", lang: "fr" }),
    `${BASE}?hub=kirchberg&size=70&ten=rent&lang=fr`);
  assert.equal(shareUrl(BASE, { hash: "#/c/0204", hub: "kirchberg", size: 70, tenure: "rent", lang: "en" }),
    `${BASE}?lang=en#/c/0204`);
  assert.equal(shareUrl(BASE, {}), BASE);
  // round trip
  const u = new URL(shareUrl(BASE, { hub: "mersch", size: 150, tenure: "buy" }));
  assert.deepEqual(parseShareState(u.search), { hub: "mersch", size: 150, tenure: "buy" });
});
