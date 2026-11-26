// Regenerate the code-native brand assets after changing the ear/speech mark.
import fs from "node:fs";
import sharp from "sharp";
const mark = `<g fill="none" stroke="#526db5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19C7 9 13 4 22 4c9 0 15 6 15 14 0 7-4 10-8 14-3 3-3 8-9 8-3 0-5-1-7-3l-6 3 2-8"/><path d="M14 18c0-5 3-8 8-8s8 3 8 8c0 4-3 5-5 7M20 22c-2 0-3 2-3 4s1 3 3 3"/></g>`;
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 52 52"><rect width="52" height="52" rx="13" fill="#f0f4fc"/><g transform="translate(6 4)">${mark}</g></svg>`;
const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="90" viewBox="0 0 280 90"><g transform="translate(5 4) scale(1.8)">${mark}</g><text x="91" y="63" fill="#303744" font-family="Pretendard, Malgun Gothic, sans-serif" font-size="58" font-weight="600" letter-spacing="-4">귀뜸</text></svg>`;
const share = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#f8f9fb"/><rect x="60" y="60" width="1080" height="510" rx="32" fill="white" stroke="#e4e8ef"/><g transform="translate(130 110) scale(1.8)">${mark}</g><g fill="#303744" font-family="Pretendard, Malgun Gothic, sans-serif"><text x="221" y="172" font-size="52" font-weight="600">귀뜸</text><text x="130" y="300" font-size="56" font-weight="600">생각을 나누고, 좋은 곳을 잇다.</text><text x="130" y="369" font-size="27" fill="#687384">선택으로 만나는 속마음 · 함께 걷고 싶은 발걸음</text><text x="130" y="485" font-size="23" fill="#526db5">gwiteem.com</text></g></svg>`;
async function main() {
  fs.writeFileSync("src/app/icon.svg", icon);
  fs.writeFileSync("public/brand/gwiteem-logo.svg", logo);
  fs.writeFileSync("public/brand/gwiteem-share.svg", share);
  await sharp(Buffer.from(icon))
    .resize(192)
    .png()
    .toFile("public/brand/gwiteem-icon.png");
  await sharp(Buffer.from(icon))
    .resize(180)
    .png()
    .toFile("src/app/apple-icon.png");
  const favicon = await sharp(Buffer.from(icon)).resize(48).png().toBuffer();
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header[6] = 48;
  header[7] = 48;
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(favicon.length, 14);
  header.writeUInt32LE(22, 18);
  fs.writeFileSync("src/app/favicon.ico", Buffer.concat([header, favicon]));
  await sharp(Buffer.from(share))
    .png()
    .toFile("public/brand/gwiteem-share.png");
  await sharp(Buffer.from(logo))
    .resize(560, 180)
    .png()
    .toFile("public/brand/gwiteem-wordmark-ko.png");
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
