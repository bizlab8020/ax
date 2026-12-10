"""표지 PDF와 본문 PDF를 합칩니다. 본문의 책갈피(목차)를 유지합니다. 필요: pip install pypdf"""
import sys
from pypdf import PdfWriter, PdfReader

cover, body, out = sys.argv[1:4]
w = PdfWriter()
w.append(PdfReader(cover), import_outline=False)
w.append(PdfReader(body), import_outline=True)
w.add_metadata({'/Title': 'AI 웹소설 연재 키트: 판타지 편', '/Author': 'BizLab'})
with open(out, 'wb') as f:
    w.write(f)
