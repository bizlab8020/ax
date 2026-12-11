"""완성 PDF에서 상세페이지용 미리보기 PDF를 뽑습니다: 표지, 차례 2쪽, 들어가며, 1장 첫 쪽, 4장 첫 두 쪽, 7장 첫 쪽."""
import pathlib
from pypdf import PdfReader, PdfWriter

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
r = PdfReader(ROOT / 'AI웹소설연재키트_판타지편.pdf')
text = [(p.extract_text() or '').replace(' ', '') for p in r.pages]
first = lambda key: next(i for i, t in enumerate(text) if key in t)
toc, intro, ch1, ch4, ch7 = first('CONTENTS'), first('INTRO'), first('CHAPTER1'), first('CHAPTER4'), first('CHAPTER7')
pages = sorted(set([0] + list(range(toc, intro)) + [intro, intro + 1, ch1, ch4, ch4 + 1, ch7]))
w = PdfWriter()
for i in pages:
    w.add_page(r.pages[i])
w.add_metadata({'/Title': 'AI 웹소설 연재 키트: 판타지 편 (미리보기)', '/Author': 'BizLab'})
w.write(ROOT / 'AI웹소설연재키트_판타지편_미리보기.pdf')
print('미리보기 쪽:', [p + 1 for p in pages])

# 상세페이지용 이미지 (poppler의 pdftoppm 필요)
import subprocess
IMG = ROOT / '상세페이지_이미지'
IMG.mkdir(exist_ok=True)
src = str(ROOT / 'AI웹소설연재키트_판타지편.pdf')
for name, idx in [('01_표지', 0), ('02_차례', toc), ('03_교정예시', ch4 + 1), ('04_회차루틴', first('CHAPTER3')), ('05_실전예시', ch7 + 3), ('06_예시1화', first('APPENDIXE') + 1)]:
    subprocess.run(['pdftoppm', '-r', '200', '-png', '-singlefile', '-f', str(idx + 1), '-l', str(idx + 1), src, str(IMG / name)], check=True)
print('상세페이지 이미지:', sorted(p.name for p in IMG.glob('*.png')))
