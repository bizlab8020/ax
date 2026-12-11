"""전자책 원고(_제작소스/본문.html)에 작업파일 원문을 부록으로 넣어 전자책.html을 만듭니다.
필요: pip install markdown
실행 순서는 _제작소스/README_제작.md 참고
"""
import re, pathlib, markdown

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
SRC = ROOT / '_제작소스' / '본문.html'
OUT = ROOT / '_제작소스' / '전자책.html'

LIST = re.compile(r'^\s*([-*•]|\d+\.)\s')

def md_to_html(text):
    lines, out = text.split('\n'), []
    for i, line in enumerate(lines):
        # markdown은 목록 앞에 빈 줄이 있어야 목록으로 인식하므로 보정합니다.
        if LIST.match(line) and out and out[-1].strip() and not LIST.match(out[-1]) and not out[-1].startswith('#'):
            out.append('')
        out.append(line)
    return markdown.markdown('\n'.join(out), extensions=['tables', 'sane_lists'])

html = SRC.read_text(encoding='utf-8')
html = re.sub(r'<!--MD:(.+?)-->', lambda m: md_to_html((ROOT / m.group(1)).read_text(encoding='utf-8')), html)
OUT.write_text(html, encoding='utf-8')
print('전자책.html 생성:', OUT)
