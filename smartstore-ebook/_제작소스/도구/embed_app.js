// 작업파일의 md 문서를 연재작업실.html 안에 넣어, 서버 없이 열리는 단일 HTML로 만듭니다.
// 작업파일을 고친 뒤 실행: node _제작소스/도구/embed_app.js
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', '..');
const HTML = path.join(DIR, '연재작업실.html');
const FILES = [
  '00_먼저읽어주세요.md', '01_장르기준서.md', '02_문체규칙.md', '03_기획인터뷰_프롬프트.md',
  '04_회차집필_프롬프트.md', '05_기록정리_프롬프트.md', '06_연속성점검_프롬프트.md', '07_작품소개글_프롬프트.md',
  '08_장르모듈.md', '09_표지이미지_프롬프트.md', '10_투고기획서_프롬프트.md',
].map(f => '작업파일/' + f).concat([
  '10_작품기획서.md', '11_세계관바이블.md', '12_능력시스템규칙.md', '13_인물표.md',
  '14_플롯과아웃라인.md', '15_회차로그.md', '1화_원고.md',
].map(f => '예시작품/' + f));

const blocks = FILES.map(f => {
  const text = fs.readFileSync(path.join(DIR, f), 'utf8').replace(/<\/script/gi, '<\\/script');
  return `<script type="text/plain" data-path="${f}">\n${text}</script>`;
}).join('\n');

const html = fs.readFileSync(HTML, 'utf8');
const re = /<!--EMBED:START-->[\s\S]*?<!--EMBED:END-->/;
if (!re.test(html)) throw new Error('연재작업실.html에 EMBED 표식이 없습니다.');
fs.writeFileSync(HTML, html.replace(re, () => `<!--EMBED:START-->\n${blocks}\n<!--EMBED:END-->`));
console.log(`${FILES.length}개 문서를 연재작업실.html에 넣었습니다.`);
