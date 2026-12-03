import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = [
  "src/components/support/data.ts",
  "src/components/support/SupportPage.tsx",
  "src/components/support/Certificate.tsx",
  "src/components/layout/SiteChrome.tsx",
]
  .map((file) => readFileSync(file, "utf8"))
  .join("\n");

test("support proposal keeps the payment, tax, and identity rules", () => {
  assert.match(source, /不可抵稅/);
  assert.match(source, /並非國立政治大學官方網頁/);
  assert.match(source, /登記 QR Code 尚未建立/);
  assert.match(source, /202612010002/);
  assert.match(source, /金融科技發展路徑圖（2\.0）/);
  assert.doesNotMatch(source, /審閱備註/);
  assert.doesNotMatch(source, /局號|劃撥帳號|帳號[:：\s]*\d/);
  assert.doesNotMatch(source, /nccu-logo|政大校徽|大學識別/);
});
