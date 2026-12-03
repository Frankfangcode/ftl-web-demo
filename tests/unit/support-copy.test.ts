import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { AMOUNT_STEPS, tierForAmount } from "../../src/components/support/data.ts";

const source = [
  "src/components/support/data.ts",
  "src/components/support/SupportPage.tsx",
  "src/components/support/Certificate.tsx",
  "src/components/support/AmountPicker.tsx",
  "src/components/layout/SiteChrome.tsx",
]
  .map((file) => readFileSync(file, "utf8"))
  .join("\n");

test("support proposal keeps the payment, tax, and identity rules", () => {
  assert.match(source, /不可抵稅/);
  assert.match(source, /並非國立政治大學官方網頁/);
  assert.match(source, /page\.line\.me\/nccufintechlab/);
  assert.match(source, /用途指定給 FTL/);
  assert.match(source, /不附對價/);
  assert.doesNotMatch(source, /陳顯立|ai-business-class-group/);
  assert.match(source, /202612010002/);
  assert.match(source, /金融科技發展路徑圖（2\.0）/);
  assert.doesNotMatch(source, /審閱備註/);
  assert.doesNotMatch(source, /局號|劃撥帳號|帳號[:：\s]*\d/);
  assert.doesNotMatch(source, /nccu-logo|政大校徽|大學識別/);
  assert.match(source, /金級/);
  assert.match(source, /白金級/);
  assert.match(source, /翡翠級/);
  assert.match(source, /鑽石級/);
  assert.match(source, /自訂金額/);
  assert.match(source, /NT\$10,000/);
  assert.match(source, /NT\$30,000/);
  assert.match(source, /NT\$100,000/);
  assert.match(source, /NT\$160,000 以上/);
  assert.match(source, /約 US\$3,000/);
  assert.match(source, /約 US\$5,000/);
  assert.doesNotMatch(source, /NT\$6,000|NT\$12,000|NT\$36,000|銅級|銀級/);
});

test("support certificate preview follows the club template without a school seal or signature", () => {
  const cert = readFileSync("src/components/support/Certificate.tsx", "utf8");
  assert.match(cert, /預覽示意/);
  assert.match(cert, /您的姓名/);
  assert.match(cert, /FTL Supporter Membership/);
  assert.match(cert, /感謝狀/);
  assert.match(cert, /方澤享/);
  assert.doesNotMatch(cert, /NT\$|6,000|12,000|36,000/);
  assert.doesNotMatch(cert, /nccu-logo|政大校徽|大學識別/);
  assert.doesNotMatch(cert, /signature|手寫簽名/);
});

test("support photos are committed files and omit the unapproved group shot", () => {
  const page = readFileSync("src/components/support/photos.ts", "utf8");
  const files = [...page.matchAll(/file: "([^"]+\.jpg)"/g)].map((match) => match[1]);
  assert.ok(files.length >= 10);
  assert.ok(!files.includes("2026-09-23-ai-business-class-group.jpg"));
  for (const file of files) {
    assert.equal(existsSync(`public/support-photos/${file}`), true, file);
  }
});

test("amount picker steps through the five preset amounts and maps them to tiers", () => {
  assert.deepEqual([...AMOUNT_STEPS], [10000, 30000, 50000, 100000, 150000]);
  assert.equal(tierForAmount(5000), null);
  assert.equal(tierForAmount(10000), "gold");
  assert.equal(tierForAmount(50000), "platinum");
  assert.equal(tierForAmount(150000), "jade");
  assert.equal(tierForAmount(160000), "diamond");
});
