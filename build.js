// md 문서를 webnovel-fantasy/index.html 안에 넣어, 서버 없이 열리는 단일 HTML로 만듭니다.
// md 파일을 고친 뒤 실행: npm run build
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'webnovel-fantasy');
const HTML = path.join(DIR, 'index.html');
const FILES = [
  '01_장르프레임워크.md', '02_스타일팩.md', '03_셋업프롬프트.md',
  'prompts/04_회차집필.md', 'prompts/05_기록갱신.md', 'prompts/06_연속성점검.md', 'README.md',
];

const blocks = FILES.map(f => {
  const text = fs.readFileSync(path.join(DIR, f), 'utf8').replace(/<\/script/gi, '<\\/script');
  return `<script type="text/plain" data-path="${f}">\n${text}</script>`;
}).join('\n');

const html = fs.readFileSync(HTML, 'utf8');
const re = /<!--EMBED:START-->[\s\S]*?<!--EMBED:END-->/;
if (!re.test(html)) throw new Error('index.html에 EMBED 표식이 없습니다.');
fs.writeFileSync(HTML, html.replace(re, () => `<!--EMBED:START-->\n${blocks}\n<!--EMBED:END-->`));
console.log(`${FILES.length}개 문서를 index.html에 넣었습니다.`);
