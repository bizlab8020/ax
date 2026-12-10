// _제작소스/전자책.html을 A5 PDF로 출력합니다. 필요: Playwright + Chromium, 글꼴은 _제작소스/fonts의 Pretendard 사용
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..', '..');
const SRC = path.join(ROOT, '_제작소스', '전자책.html');
const OUT = path.join(ROOT, 'AI웹소설연재키트_판타지편.pdf');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + SRC, { waitUntil: 'networkidle' });
  const fs = require('fs');
  const tmpCover = OUT + '.cover.pdf', tmpBody = OUT + '.body.pdf';
  // 표지(1쪽)는 쪽 번호 없이, 본문(2쪽부터)은 쪽 번호를 넣어 따로 출력한 뒤 합칩니다.
  await page.pdf({ path: tmpCover, preferCSSPageSize: true, printBackground: true, pageRanges: '1' });
  await page.pdf({
    path: tmpBody,
    pageRanges: '2-',
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;font-family:'Pretendard',sans-serif;font-size:7px;color:#9a8f82;padding:0 15mm;display:flex;justify-content:space-between">
      <span>AI 웹소설 연재 키트: 판타지 편</span><span class="pageNumber"></span></div>`,
    outline: true,
    tagged: true,
  });
  await browser.close();
  const { execFileSync } = require('child_process');
  execFileSync('python3', [path.join(__dirname, 'merge_pdf.py'), tmpCover, tmpBody, OUT], { stdio: 'inherit' });
  fs.unlinkSync(tmpCover); fs.unlinkSync(tmpBody);
  console.log('PDF 생성:', OUT);
})();
