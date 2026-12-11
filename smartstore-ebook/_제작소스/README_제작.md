# 전자책 제작 방법

## 파일

- `본문.html`: 전자책 원고입니다. 1~12장과 부록 F는 여기서 직접 고칩니다. 부록 A~E는 `작업파일`과 `예시작품`의 md 원문이 자동으로 들어갑니다.
- `전자책.html`: 빌드할 때 생기는 중간 파일입니다. 직접 고치지 않습니다.
- `fonts/`: Pretendard 글꼴(SIL Open Font License, `Pretendard-LICENSE.txt`).
- `도구/`: 빌드 스크립트.

## 준비

- Node.js와 Python 3
- `npm install playwright` 후 `npx playwright install chromium`
- `pip install markdown pypdf`
- poppler의 `pdftoppm` (상세페이지 이미지용)
- Pretendard 글꼴을 컴퓨터에 설치 (쪽 번호 글꼴용, `fonts/` 폴더의 ttf)

## 실행

이 폴더(`04 AI 소설연재키트 판타지편`)에서 순서대로 실행합니다.

```bash
node _제작소스/도구/embed_app.js        # 작업파일·예시작품 → 연재작업실.html에 넣기
python3 _제작소스/도구/build_ebook.py   # 본문.html + 작업파일 → 전자책.html
node _제작소스/도구/print_pdf.js        # 전자책.html → PDF (표지 쪽 번호 없음, 책갈피 포함)
python3 _제작소스/도구/make_preview.py  # 미리보기 PDF와 상세페이지 이미지
```

작업파일만 고쳤다면 네 단계를 모두, 본문만 고쳤다면 뒤의 세 단계를 실행하면 됩니다.
