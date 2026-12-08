#!/usr/bin/env python3
"""GitHub andy-room/hds 토큰을 V5 css/hds-tokens.css 한 파일로 받아 온다.

순서: Figma → 깃(andy-room/hds) → V5. HDS가 바뀌면 이 스크립트로 다시 받는다.
  python3 tools/sync-hds.py <commit> [--out css/hds-tokens.css]
바꾸는 것은 두 가지뿐이다.
  1) @media (prefers-color-scheme: dark) 블록을 뺀다 — 프로토타입은 [data-theme] 로만 테마를 바꾼다.
  2) 글꼴 이름 앞에 CDN 웹폰트 이름 'Pretendard Variable' · 'SUIT Variable'을 넣는다.
"""
import argparse
import datetime
import os
import re
import sys
import urllib.request

ORDER = ['atomic', 'colors', 'typography', 'spacing', 'radius', 'border', 'shadow', 'breakpoints', 'size']
RAW = 'https://raw.githubusercontent.com/andy-room/hds/{commit}/src/tokens/{name}.css'


def _drop_block(text, start_pat):
    """start_pat 로 시작하는 @-블록을 중괄호 짝을 맞춰 통째로 지운다."""
    while True:
        m = re.search(start_pat, text)
        if not m:
            return text
        i = text.index('{', m.end() - 1)
        depth = 0
        j = i
        while j < len(text):
            if text[j] == '{':
                depth += 1
            elif text[j] == '}':
                depth -= 1
                if depth == 0:
                    break
            j += 1
        end = j + 1
        while end < len(text) and text[end] == '\n':
            end += 1
        text = text[:m.start()] + text[end:]


def _fix_fonts(text):
    text = re.sub(r"(--font-default:\s*)'Pretendard'", r"\1'Pretendard Variable', 'Pretendard'", text)
    text = re.sub(r"(--font-number:\s*)'SUIT',\s*'Pretendard'",
                  r"\1'SUIT Variable', 'SUIT', 'Pretendard Variable', 'Pretendard'", text)
    return text


def transform(files, commit, date):
    head = (
        "/* HDS (Hunet Design System) 토큰 — 원본: github.com/andy-room/hds  src/tokens/*.css\n"
        f" * 커밋 {commit} · 받은 날 {date} · tools/sync-hds.py 로 생성(직접 고치지 말 것)\n"
        " * 바꾼 것: 시스템 다크 모드 미디어 쿼리 블록 제외([data-theme]로만 테마 전환),\n"
        " *          글꼴 앞에 CDN 웹폰트 이름 'Pretendard Variable' · 'SUIT Variable' 추가. */\n"
    )
    parts = []
    for name in ORDER:
        body = files[name]
        body = '\n'.join(l for l in body.split('\n') if not l.strip().startswith('@import'))
        body = _drop_block(body, r'@media\s*\(\s*prefers-color-scheme[^{]*\{')
        body = _fix_fonts(body)
        parts.append(f"/* ══════ {name}.css ══════ */\n" + body.strip('\n') + '\n')
    return head + '\n' + '\n'.join(parts)


def fetch(commit):
    out = {}
    for name in ORDER:
        with urllib.request.urlopen(RAW.format(commit=commit, name=name), timeout=30) as r:
            out[name] = r.read().decode('utf-8')
    return out


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument('commit')
    ap.add_argument('--out', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'css', 'hds-tokens.css'))
    a = ap.parse_args(argv)
    css = transform(fetch(a.commit), a.commit, datetime.date.today().isoformat())
    with open(a.out, 'w', encoding='utf-8') as f:
        f.write(css)
    print(f'wrote {a.out} ({len(css.splitlines())} lines) from andy-room/hds@{a.commit}')


if __name__ == '__main__':
    sys.exit(main())
