#!/usr/bin/env python3
"""V5를 최신 HDS(andy-room/hds) 시멘틱 값에 맞추는 단계별 변환 — docs/2026-12-08-hds-semantic-design.md

  python3 tools/hds_migrate.py <p0|p1|p2> [--dry-run] [--revert f]
    p0 = 토큰 이름 대응(MIGRATIONS 중 아직 안 한 것만 · tools/hds-applied.json에 기록) — css/home.css · css/app.css · js/app.js · index.html · concepts 쪽
    p1 = 같은 값 숫자 → 토큰, p2 = 같은 값 색 → 테마 토큰(지금 home.css 위에서 다시 돎)
    → tools/out/<단계>-report.txt(바꾼 자리 · 판단이 필요했던 자리) · tools/out/<단계>-expected.json(style-diff 기대 목록)
공용 함수(iter_decls · apply_edits · defined_vars · undefined_vars · write_expected)는 뒤 단계가 함께 쓴다.
"""
import argparse
import subprocess
import json
import os
import re
import sys
from collections import namedtuple

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)                       # hu-renewal-v5
BACKUP = os.path.join(os.path.dirname(ROOT), 'hu-renewal-v5-backup')
OUT = os.path.join(HERE, 'out')
FILES = {'home': 'css/home.css', 'app_css': 'css/app.css', 'app_js': 'js/app.js', 'index': 'index.html',
         'concepts_css': 'css/concepts.css', 'concepts_js': 'js/concepts.js', 'concepts': 'concepts.html'}
PAGES = {'index.html': ['app_css', 'home', 'app_js', 'index'],              # 페이지마다 함께 읽히는 파일(깨진 이름 점검 단위)
         'concepts.html': ['app_css', 'concepts_css', 'concepts_js', 'concepts']}
APPLIED = os.path.join(HERE, 'hds-applied.json')    # 파일마다 이미 한 이름 대응(MIGRATIONS id) 기록
TOKENS = 'css/hds-tokens.css'

Decl = namedtuple('Decl', 'start end selector media prop value')

# ───────────────────────── 공용: CSS 선언 읽기 ─────────────────────────

def _skip(text, i):
    """i가 주석 · 문자열 시작이면 그 끝 다음 위치를, 아니면 None."""
    if text.startswith('/*', i):
        j = text.find('*/', i + 2)
        return len(text) if j < 0 else j + 2
    c = text[i]
    if c in '"\'':
        j = i + 1
        while j < len(text) and text[j] != c:
            j += 2 if text[j] == '\\' else 1
        return j + 1
    return None


def iter_decls(text):
    """CSS 텍스트의 선언을 차례로 돌려준다. media = 바깥 @media · @supports 조건(공백으로 이음), @keyframes 안은 '@keyframes 이름'."""
    stack = []          # ('at', prelude) | ('rule', selector)
    seg = None          # 지금 조각의 시작 위치(공백 제외)
    depth_paren = 0
    i, n = 0, len(text)

    def media():
        parts = []
        for kind, pre in stack:
            if kind != 'at':
                continue
            m = re.match(r'@(media|supports)\s*(.*)$', pre, re.S)
            parts.append(m.group(2).strip() if m else pre)
        return ' '.join(parts) or None

    def emit(a, b):
        piece = text[a:b]
        k, depth = 0, 0
        while k < len(piece):
            s = _skip(piece, k)
            if s is not None:
                k = s
                continue
            ch = piece[k]
            if ch == '(':
                depth += 1
            elif ch == ')':
                depth -= 1
            elif ch == ':' and depth == 0:
                break
            k += 1
        if k >= len(piece):
            return None
        prop = piece[:k].strip()
        if not prop or not re.match(r'^-?-?[A-Za-z][\w-]*$', prop):
            return None
        val = piece[k + 1:]
        end = b
        while end > a and text[end - 1] in ' \t\r\n':
            end -= 1
        sel = next((p for kind, p in reversed(stack) if kind == 'rule'), None)
        return Decl(a, end, sel, media(), prop, val.strip())

    while i < n:
        s = _skip(text, i)
        if s is not None:
            if seg is None and not text.startswith('/*', i):
                seg = i
            i = s
            continue
        c = text[i]
        if c == '(':
            depth_paren += 1
        elif c == ')':
            depth_paren = max(0, depth_paren - 1)
        elif depth_paren == 0 and c == '{':
            pre = re.sub(r'/\*.*?\*/', '', text[seg if seg is not None else i:i], flags=re.S)
            pre = re.sub(r'\s+', ' ', pre).strip()
            stack.append(('at', pre) if pre.startswith('@') else ('rule', pre))
            seg = None
        elif depth_paren == 0 and c in ';}':
            if seg is not None and stack and stack[-1][0] == 'rule':
                d = emit(seg, i)
                if d:
                    yield d
            seg = None
            if c == '}' and stack:
                stack.pop()
        elif seg is None and not c.isspace():
            seg = i
        i += 1
    if seg is not None and stack and stack[-1][0] == 'rule':
        d = emit(seg, n)
        if d:
            yield d


def apply_edits(text, edits):
    for a, b, new in sorted(edits, key=lambda e: e[0], reverse=True):
        text = text[:a] + new + text[b:]
    return text


VAR_USE = re.compile(r'var\(\s*(--[A-Za-z0-9_-]+)')
VAR_DEF = re.compile(r'(?<![\w-])(--[A-Za-z0-9_-]+)\s*:')
JS_SET = re.compile(r'setProperty\(\s*[\'"](--[A-Za-z0-9_-]+)')


def defined_vars(css):
    return set(VAR_DEF.findall(css)) | set(JS_SET.findall(css))


def undefined_vars(text, defined):
    return sorted({m for m in VAR_USE.findall(text) if m not in defined})


def write_expected(phase, pairs):
    os.makedirs(OUT, exist_ok=True)
    seen, out = set(), []
    for p in pairs:
        k = json.dumps(p, sort_keys=True, ensure_ascii=False)
        if k not in seen:
            seen.add(k)
            out.append(p)
    with open(os.path.join(OUT, f'{phase}-expected.json'), 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)


# ───────────────────────── P0: 이름 대응표 ─────────────────────────

RENAME = {
    # 6-1 간격(값 같음, 이름만 2배 단위로)
    '--spacing-0-5': '--spacing-1', '--spacing-1': '--spacing-2', '--spacing-2': '--spacing-4',
    '--spacing-3': '--spacing-6', '--spacing-4': '--spacing-8', '--spacing-5': '--spacing-10',
    '--spacing-6': '--spacing-12', '--spacing-8': '--spacing-16', '--spacing-10': '--spacing-20',
    '--spacing-12': '--spacing-24', '--spacing-16': '--spacing-32', '--spacing-20': '--spacing-40',
    # 6-2 모서리
    '--radius-sm': '--radius-xs', '--radius-md': '--radius-sm',
    # 6-3 배경
    '--bg-strong': '--bg-ghost', '--bg-muted': '--bg-faint',
    # 6-5 상호작용
    '--interaction-text-hover': '--role-hover', '--interaction-text-pressed': '--role-pressed',
    # 6-7 글자
    '--font-regular': '--font-normal',
}
for _st in ['success', 'warning', 'error', 'info']:
    RENAME[f'--role-{_st}-fg'] = f'--icon-{_st}-color-round'   # 6-6
    RENAME[f'--role-{_st}-bg'] = f'--st-{_st}-bg'               # 6-6 V5 별칭(다크 값 때문)

NAME = re.compile(r'(?<![\w-])--[A-Za-z0-9_-]+')


def rename_tokens(text, table=None):
    t = RENAME if table is None else table
    return NAME.sub(lambda m: t.get(m.group(0), m.group(0)), text)


# HDS가 바뀔 때마다 한 줄씩 더함(옛 커밋 → 새 커밋, 그때의 이름 대응표). 한 파일에 같은 대응을 두 번 하지 않도록 hds-applied.json에 적는다
MIGRATIONS = [{'id': 'f367d8b→04ac761', 'rename': RENAME}]


def pending(applied, path, migs=None):
    done = set(applied.get(path, []))
    return [m for m in (MIGRATIONS if migs is None else migs) if m['id'] not in done]


def prev_tokens():
    """맞추기 전 토큰 파일 = 깃 HEAD의 css/hds-tokens.css(sync-hds로 새로 만든 뒤 · 커밋 전에 p0을 돌림). 못 읽으면 백업 것."""
    try:
        return subprocess.run(['git', '-C', ROOT, 'show', 'HEAD:./' + TOKENS], capture_output=True, text=True, check=True).stdout
    except Exception:
        return read(TOKENS, BACKUP)


ST_ALIAS_LIGHT = ('  --st-success-bg: var(--color-green-200); --st-warning-bg: var(--color-orange-200); '
                  '--st-error-bg: var(--color-red-100); --st-info-bg: var(--color-blue-200);   '
                  '/* 2026-12-08 HDS P0: 상태 바탕 = 옛 --role-*-bg(새 HDS에 없음, atomic 색 + 다크 별칭) */\n')
ST_ALIAS_DARK = ("[data-theme='dark']{--st-success-bg:rgba(0,153,51,.15);--st-warning-bg:rgba(255,146,0,.15);"
                 "--st-error-bg:rgba(250,46,67,.15);--st-info-bg:rgba(0,102,255,.15)}   "
                 "/* 2026-12-08 HDS P0: 상태 바탕 다크 = 7월 HDS 다크 값 */\n")


def theme_values(css):
    """토큰 파일 → ({이름: 라이트 값}, {이름: 다크 값})(다크는 라이트 위에 덮음)."""
    light, dark = {}, {}
    for d in iter_decls(css):
        if not d.prop.startswith('--') or d.media:
            continue
        sel = re.sub(r'\s+', '', (d.selector or '').replace('"', "'"))
        if sel in ("[data-theme='dark']", "html[data-theme='dark']", ":root[data-theme='dark']"):
            dark[d.prop] = d.value          # 테마 전체 다크 값만(부품 안에서 덮는 규칙은 제외)
        elif sel in (':root', 'html'):
            light[d.prop] = d.value
    return light, {**light, **dark}


THEME_ROOTS = {':root', 'html', "[data-theme='dark']", "html[data-theme='dark']", ":root[data-theme='dark']",
               "[data-theme='light']", "html[data-theme='light']", ":root[data-theme='light']"}


def scoped_tokens(css):
    """테마 루트가 아닌 곳(부품 선택자 · 미디어 쿼리 안)에서 다시 정의되는 사용자 속성 이름들."""
    out = set()
    for d in iter_decls(css):
        if not d.prop.startswith('--'):
            continue
        parts = [re.sub(r'\s+', '', p.replace('"', "'")) for p in (d.selector or '').split(',')]
        if d.media or not all(p in THEME_ROOTS for p in parts):
            out.add(d.prop)
    return out


def link_targets(light, css):
    """잇는 대상 토큰 = 라이트 값 목록에서 HU가 부품 안에서 다시 정의하는 토큰을 뺀 것."""
    sc = scoped_tokens(css)
    return {k: v for k, v in light.items() if k not in sc}


def resolve(name, vals, seen=()):
    v = vals.get(name)
    if v is None or name in seen:
        return None
    v = re.sub(r'\s+', ' ', re.sub(r'/\*.*?\*/', ' ', v, flags=re.S)).strip()
    def sub(m):
        r = resolve(m.group(1), vals, seen + (name,))
        return r if r is not None else (m.group(2) or m.group(0))
    return re.sub(r'var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)', sub, v)


def css_color(v):
    """#RRGGBB · rgba() → getComputedStyle 모양(rgb(r, g, b) / rgba(r, g, b, a)). 색이 아니면 None."""
    v = v.strip()
    m = re.fullmatch(r'#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?', v)
    if m:
        r, g, b = (int(m.group(1)[k:k + 2], 16) for k in (0, 2, 4))
        if m.group(2) and m.group(2).lower() != 'ff':
            a = round(int(m.group(2), 16) / 255, 3)
            return f'rgba({r}, {g}, {b}, {a:g})'
        return f'rgb({r}, {g}, {b})'
    m = re.fullmatch(r'#([0-9a-fA-F]{3})', v)
    if m:
        r, g, b = (int(ch * 2, 16) for ch in m.group(1))
        return f'rgb({r}, {g}, {b})'
    m = re.fullmatch(r'rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+%?))?\s*\)', v)
    if m:
        r, g, b = (int(float(x)) for x in m.group(1, 2, 3))
        a = m.group(4)
        if a is None:
            return f'rgb({r}, {g}, {b})'
        a = float(a[:-1]) / 100 if a.endswith('%') else float(a)
        return f'rgb({r}, {g}, {b})' if a == 1 else f'rgba({r}, {g}, {b}, {a:g})'
    return None


def read(rel, base=ROOT):
    with open(os.path.join(base, rel), encoding='utf-8') as f:
        return f.read()


def write(rel, text):
    with open(os.path.join(ROOT, rel), 'w', encoding='utf-8') as f:
        f.write(text)


def p0(dry):
    rep = []
    applied = json.load(open(APPLIED, encoding='utf-8')) if os.path.exists(APPLIED) else {}
    src = {k: read(v) for k, v in FILES.items()}
    new, todo, targets = {}, {}, set()
    for k, path in FILES.items():
        t, todo[k] = src[k], pending(applied, path)
        for m in todo[k]:
            t = rename_tokens(t, m['rename'])
            targets |= set(m['rename'].values())
        new[k] = t
    ran = [k for k in FILES if todo[k]]
    if not ran:
        rep.append('이름 대응: 모든 파일이 이미 맞춰져 있음(hds-applied.json) — 점검만 다시 함')
    for k in ran:
        n = sum(1 for a, b in zip(NAME.findall(src[k]), NAME.findall(new[k])) if a != b)
        rep.append(f'이름 대응 {", ".join(m["id"] for m in todo[k])}: {FILES[k]} {n}곳')
    # 별칭 층: 상태 바탕 별칭(옛 --role-*-bg) — 두 페이지가 함께 읽는 app.css 머리말 바로 아래
    a = new['app_css']
    if '--st-success-bg' not in a:
        h = a.index('*/') + 3 if a.startswith('/*') else 0
        new['app_css'] = a[:h] + ':root{\n' + ST_ALIAS_LIGHT + '}\n' + ST_ALIAS_DARK + a[h:]
    # 정의 없는 var — 페이지마다(그 페이지가 읽는 파일 + 토큰 파일)
    tokens, old_tokens = read(TOKENS), prev_tokens()
    undef, pre = {}, {}
    for page, keys in PAGES.items():
        defined = defined_vars(tokens) | set().union(*(defined_vars(new[k]) for k in keys))
        old_defined = defined_vars(old_tokens) | set().union(*(defined_vars(src[k]) for k in keys))
        for k in keys:
            for v in undefined_vars(new[k], defined):
                # 맞추기 전에도 정의가 없던 이름 = HU 자체 값(대체값 var(--x, 값) · 갤럭시 화면 변수) — HDS 갱신과 무관
                (undef if v in old_defined or v in targets else pre).setdefault(v, set()).add(f'{page} {FILES[k]}')
    rep.append(f'정의 없는 var(HDS 갱신으로 깨진 이름): {len(undef)}')
    rep += [f'  {v}  ({", ".join(sorted(fs))})' for v, fs in sorted(undef.items())]
    rep.append(f'원래부터 정의 없는 var(HU 자체 대체값 · 갤럭시 변수, 그대로 둠): {len(pre)}')
    rep += [f'  {v}  ({", ".join(sorted(fs))})' for v, fs in sorted(pre.items())]
    # 기대 목록(style-diff는 index.html만 봄): 이번에 index.html 쪽 파일 이름을 바꿨을 때만 새로 만듦
    subs, idx = [], [k for k in PAGES['index.html'] if k in ran]
    if idx:
        old_l, old_d = theme_values(old_tokens + '\n' + src['home'])
        new_l, new_d = theme_values(tokens + '\n' + new['home'])
        for name in sorted(set().union(*(set(VAR_USE.findall(src[k])) for k in idx))):
            nn = name
            for m in todo['home'] or todo[idx[0]]:
                nn = m['rename'].get(nn, nn)
            for ov, nv, th in ((old_l, new_l, '라이트'), (old_d, new_d, '다크')):
                a, b = resolve(name, ov), resolve(nn, nv)
                if a is None or b is None or a == b:
                    continue
                ca, cb = css_color(a), css_color(b)
                if ca and cb:
                    if ca != cb:
                        subs.append({'sub': True, 'prop': '*', 'from': ca, 'to': cb, 'theme': th})
                        rep.append(f'값 바뀜({th}) {name} → {nn}: {a} → {b}')
                elif re.fullmatch(r'-?[\d.]+px', a) and re.fullmatch(r'-?[\d.]+px', b):
                    subs.append({'sub': True, 'prop': '*', 'from': a, 'to': b, 'theme': th})
                    rep.append(f'값 바뀜({th}) {name} → {nn}: {a} → {b}')
                else:
                    rep.append(f'값 바뀜(직접 확인 필요, {th}) {name} → {nn}: {a} → {b}')
    elif ran:
        rep.append('index.html 쪽 파일은 이미 맞춰져 있어 기대 목록(out/p0-expected.json)은 그대로')
    if not dry:
        for k, t in new.items():
            if t != src[k]:
                write(FILES[k], t)
        for k in ran:
            applied[FILES[k]] = applied.get(FILES[k], []) + [m['id'] for m in todo[k]]
        with open(APPLIED, 'w', encoding='utf-8') as f:
            json.dump(applied, f, ensure_ascii=False, indent=1)
        if idx:
            write_expected('p0', subs)
    return rep, len(undef)


# ───────────────────────── P1: 같은 값 숫자 → 토큰(spec §0-3) ─────────────────────────

SPACE_PROP = re.compile(r'^(?:(?:padding|margin)(?:-(?:top|right|bottom|left|inline|block)(?:-(?:start|end))?)?|gap|row-gap|column-gap)$')
BORDER_W_PROP = re.compile(r'^(?:border(?:-(?:top|right|bottom|left))?(?:-width)?|border-width|outline(?:-width)?)$')
SPACING_PX = {2 * n: n for n in (1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 50)}
RADIUS_PX = {4: 'xs', 8: 'sm', 12: 'md', 16: 'lg', 20: 'xl', 32: '2xl', 40: '3xl'}
TEXT_PX = {12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 64}
PX = re.compile(r'^(-?)(\d+(?:\.\d+)?)px$')


def _num_token(prop, tok):
    m = PX.match(tok)
    if not m:
        return None
    neg, x = m.group(1), float(m.group(2))
    if x == 0 or x != int(x):
        return None
    x = int(x)
    name = None
    if 'radius' in prop and prop.startswith('border'):
        name = f'--radius-{RADIUS_PX[x]}' if x in RADIUS_PX else ('--radius-full' if x >= 999 else None)
    elif SPACE_PROP.match(prop):
        name = f'--spacing-{SPACING_PX[x]}' if x in SPACING_PX else None
    elif prop == 'font-size':
        name = f'--text-{x}' if x in TEXT_PX else None
    elif BORDER_W_PROP.match(prop):
        name = f'--border-{x}' if 1 <= x <= 4 else None
    if not name:
        return None
    return f'calc(var({name}) * -1)' if neg else f'var({name})'


def link_number(prop, value):
    """값의 맨 바깥 px 숫자 중 HDS 토큰과 같은 값만 var(--토큰)으로(괄호 안 · 다른 단위는 그대로)."""
    out, i, n, depth, tok = [], 0, len(value), 0, ''
    def flush():
        nonlocal tok
        if tok:
            out.append(_num_token(prop, tok) or tok)
            tok = ''
    while i < n:
        c = value[i]
        if depth == 0 and (c.isspace() or c in ',/'):
            flush(); out.append(c)
        elif c == '(':
            depth += 1; tok += c
        elif c == ')':
            depth -= 1; tok += c
        else:
            tok += c
        i += 1
    flush()
    return ''.join(out)


def link_numbers_css(css):
    edits = []
    for d in iter_decls(css):
        if d.prop.startswith('--') or (d.media and '@keyframes' in d.media):
            continue
        nv = link_number(d.prop.lower(), d.value)
        if nv == d.value:
            continue
        orig = css[d.start:d.end]
        k = orig.index(':')
        rest = orig[k + 1:]
        lead = len(rest) - len(rest.lstrip())
        edits.append((d.start, d.end, orig[:k + 1] + rest[:lead] + nv))
    return apply_edits(css, edits), len(edits)


def p1(dry):
    rep = []
    for key in ('home', 'app_css'):
        t = read(FILES[key])
        nt, k = link_numbers_css(t)
        rep.append(f'{FILES[key]}: 같은 값 숫자 → 토큰 {k}곳')
        if not dry and nt != t:
            write(FILES[key], nt)
    if not dry:
        write_expected('p1', [{'sub': True, 'prop': '*', 'from': '999px', 'to': '900px'},
                              {'sub': True, 'prop': '*', 'from': '9999px', 'to': '900px'}])
    return rep, 0


# ───────────────────────── P3: 눈금 밖 숫자 → HDS 눈금(설계 §7-1 ~ §7-3, 결정 ① — 2026-12-08 사용자 「기준대로 맞추기」) ─────────────────────────

SPACE_SCALE = sorted(SPACING_PX)            # 2 … 100(px)
RADIUS_SCALE = sorted(RADIUS_PX)            # 4 … 40(px)
FONT_SCALE = [14, 16, 20, 24]               # V5 글자 규칙 14~24(본문 16 · 중요 20) 안의 HDS 크기
VERT_PAD = {'padding-top', 'padding-bottom', 'padding-block', 'padding-block-start', 'padding-block-end'}
CONTROL_TAGS = {'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'}
CONTROL_SEL = re.compile(r'btn|button|input|select|textarea|chip|pill')
SKIP_SNAP_SEL = re.compile(r'gx-page')


def nearest(x, scale, tie_up=False):
    """가장 가까운 눈금. 거리가 같으면 작은 쪽(tie_up이면 큰 쪽)."""
    return min(scale, key=lambda v: (abs(v - x), -v if tie_up else v))


def _pieces(value):
    """맨 바깥 공백 · 쉼표 · 빗금으로 나눈 조각 목록 [(조각, 토큰인지)]. 괄호 안은 한 토큰."""
    out, depth, tok = [], 0, ''
    for c in value:
        if depth == 0 and (c.isspace() or c in ',/'):
            if tok:
                out.append((tok, True)); tok = ''
            out.append((c, False))
        else:
            depth += (c == '(') - (c == ')')
            tok += c
    if tok:
        out.append((tok, True))
    return out


def _important(value):
    m = re.search(r'\s*!important\s*$', value)
    return (value[:m.start()], value[m.start():]) if m else (value, '')


def _px(tok):
    m = PX.match(tok)
    if not m:
        return None
    x = float(m.group(2))
    return (m.group(1), int(x)) if x == int(x) else None


def _snap_space_tok(tok, up):
    p = _px(tok)
    if not p or p[1] <= 1 or p[1] > 100 or p[1] in SPACING_PX:
        return tok
    name = f'--spacing-{SPACING_PX[nearest(p[1], SPACE_SCALE, up)]}'
    return f'calc(var({name}) * -1)' if p[0] else f'var({name})'


def snap_spacing(prop, value, control=False):
    """간격 눈금 밖 px → 가까운 --spacing(같으면 작은 쪽). 버튼 · 입력칸 · 칩의 위아래 안쪽 여백만 큰 쪽."""
    core, imp = _important(value)
    pc = _pieces(core)
    toks = [i for i, (t, k) in enumerate(pc) if k]
    up = control and prop.startswith('padding')
    if prop == 'padding':
        vert = {0} if len(toks) <= 2 else {0, 2}
    else:
        vert = set(range(len(toks))) if prop in VERT_PAD else set()
    if up and prop == 'padding' and len(toks) == 1:
        t = pc[toks[0]][0]
        v, h = _snap_space_tok(t, True), _snap_space_tok(t, False)
        return (v if v == h else f'{v} {h}') + imp
    out = [t if not k else _snap_space_tok(t, up and toks.index(i) in vert) for i, (t, k) in enumerate(pc)]
    return ''.join(out) + imp


def radius_target(px, h=None):
    """눈금 밖 모서리 → 토큰 이름(xs · sm · md · lg · xl · 2xl · 3xl · full). h = 그 규칙이 걸린 요소의 높이(화면에 없으면 None)."""
    if px <= 1:
        return None
    if px <= 3:                                     # 아주 작은 막대 모서리 = 지금 모양에 가까운 쪽
        return 'full' if h is not None and px * 2 >= h else 'xs'
    if px >= 20 or h is None:                       # 역할 밖 큰 둥글기 · 화면에 안 나옴 = 가까운 값
        return RADIUS_PX[nearest(px, RADIUS_SCALE)]
    if h <= 24:
        return 'xs'                                 # 아주 작은 배지 · 표시
    if h <= 48:
        return 'sm'                                 # 버튼 · 입력칸 · 칩 · 작은 태그
    return 'xl' if px >= 16 else 'md'               # 큰 카드 · 시트 / 카드 · 썸네일 · 패널 · 목록 상자


def snap_radius(value, h=None):
    core, imp = _important(value)
    out = []
    pcs = _pieces(core)
    one = sum(1 for _, k in pcs if k) == 1
    for t, k in pcs:
        p = _px(t) if k else None
        if one and p and p[1] > 1 and p[1] not in RADIUS_PX and h is not None and p[1] * 2 >= h:   # 지금 알약 · 동그라미 = 모양 그대로
            out.append('var(--radius-full)'); continue
        if p and p[1] not in RADIUS_PX and p[1] < 999:
            r = radius_target(p[1], h)
            t = f'var(--radius-{r})' if r else t
        out.append(t)
    return ''.join(out) + imp


def snap_font(sel, value):
    """글자 크기 눈금 밖 → 14 · 16 · 20 · 24 중 가까운 값(같으면 큰 쪽: 15 → 16). 12 밑(배지 숫자 · 아이콘 안 글자)과 왼쪽 메뉴 13은 그대로."""
    p = _px(value.strip())
    if not p or p[0] or p[1] in TEXT_PX or p[1] < 12 or (p[1] == 13 and '.lnb' in sel):
        return value
    return f'var(--text-{nearest(p[1], FONT_SCALE, tie_up=True)})'


def rule_heights(css):
    """(선택자, media) → 그 규칙의 height(px 숫자 하나일 때만) — 화면에서 못 잰 모서리의 역할 판단용."""
    out = {}
    for d in iter_decls(css):
        m = re.fullmatch(r'\s*(\d+(?:\.\d+)?)px\s*(?:!important)?\s*', d.value) if d.prop.lower() == 'height' else None
        if m:
            out[(d.selector, d.media)] = float(m.group(1))
    return out


def _snap_decl(d, probe, rh=None):
    """선언 하나 → (새 값, 이유) — 바꿀 것이 없으면 (원래 값, None)."""
    p = d.prop.lower()
    info = probe.get(edit_id(d.selector, d.media, d.prop, d.value)) or {}
    if info.get('h') is None and rh and (d.selector, d.media) in rh:
        info = dict(info, h=rh[(d.selector, d.media)], src='규칙')
    if SPACE_PROP.match(p):
        last = re.split(r'[\s>+~]+', (d.selector or '').split(',')[-1].strip())[-1]
        control = bool(CONTROL_TAGS & set(info.get('tags', []))) or bool(CONTROL_SEL.search(last))
        nv = snap_spacing(p, d.value, control)
        return nv, ('간격 · 버튼류 위아래는 큰 쪽' if control and p.startswith('padding') else '간격')
    if p.startswith('border') and 'radius' in p:
        h = info.get('h')
        return snap_radius(d.value, h), f'모서리 · 높이 {round(h) if h is not None else "화면에 없음"}' + (' (규칙 height)' if info.get('src') else '')
    if p == 'font-size':
        return snap_font(d.selector or '', d.value), '글자 크기'
    return d.value, None


def p3_candidates(css):
    """눈금 밖 숫자가 있는 선언(probe로 요소 높이 · 종류를 잴 대상)."""
    out = []
    for d in iter_decls(css):
        if d.prop.startswith('--') or (d.media and '@keyframes' in d.media) or SKIP_SNAP_SEL.search(d.selector or ''):
            continue
        p = d.prop.lower()
        if not (SPACE_PROP.match(p) or (p.startswith('border') and 'radius' in p) or p == 'font-size'):
            continue
        if _snap_decl(d, {})[0] != d.value or (SPACE_PROP.match(p) and snap_spacing(p, d.value, True) != d.value):
            out.append({'id': edit_id(d.selector, d.media, d.prop, d.value), 'sel': d.selector, 'media': d.media, 'prop': d.prop})
    return out


def snap_css(css, probe):
    edits, rec, rh = [], [], rule_heights(css)
    for d in iter_decls(css):
        if d.prop.startswith('--') or (d.media and '@keyframes' in d.media) or SKIP_SNAP_SEL.search(d.selector or ''):
            continue
        nv, why = _snap_decl(d, probe, rh)
        if not why or nv == d.value:
            continue
        orig = css[d.start:d.end]
        k = orig.index(':')
        rest = orig[k + 1:]
        edits.append((d.start, d.end, orig[:k + 1] + rest[:len(rest) - len(rest.lstrip())] + nv))
        rec.append({'id': edit_id(d.selector, d.media, d.prop, d.value), 'sel': d.selector, 'media': d.media,
                    'prop': d.prop, 'value': d.value, 'new': nv, 'why': why})
    return apply_edits(css, edits), rec


FAMILY = {'space': [f'{a}-{s}' for a in ('padding', 'margin') for s in ('top', 'right', 'bottom', 'left')] + ['row-gap', 'column-gap'],
          'radius': [f'border-{v}-{h}-radius' for v in ('top', 'bottom') for h in ('left', 'right')], 'font': ['font-size']}


def snap_pairs(rec, tokens):
    """바꾼 자리 → style-diff 기대 목록(그 속성 무리 안에서 옛 px → 새 px)."""
    light, _ = theme_values(tokens)
    pairs = set()
    for r in rec:
        p = r['prop'].lower()
        fam = 'space' if SPACE_PROP.match(p) else 'radius' if 'radius' in p else 'font'
        a = [t for t, k in _pieces(_important(r['value'])[0]) if k]
        b = [t for t, k in _pieces(_important(r['new'])[0]) if k]
        if len(b) != len(a):                                  # padding:10px → 12px 8px
            a = a * len(b)
        for x, y in zip(a, b):
            if x == y:
                continue
            m = re.fullmatch(r'(calc\()?var\((--[\w-]+)\)(?: \* -1\))?', y)
            if not m:
                continue
            v = resolve(m.group(2), light)
            v = ('-' + v) if m.group(1) else v
            for prop in FAMILY[fam]:
                pairs.add((prop, x, v))
    return [{'prop': p, 'from': a, 'to': b} for p, a, b in sorted(pairs)]


def merge_edits(old, new):
    """지난번 바꾼 기록 + 이번 기록(같은 자리는 이번 것으로)."""
    by = {r['id']: r for r in new}
    out = [by.pop(r['id'], r) for r in old]
    return out + [r for r in new if r['id'] in by]


def p3(dry):
    rep = []
    css = read(FILES['home'])
    pf = os.path.join(OUT, 'p3-probe-result.json')
    if not os.path.exists(pf):
        os.makedirs(OUT, exist_ok=True)
        with open(os.path.join(OUT, 'p3-probe.json'), 'w', encoding='utf-8') as f:
            json.dump(p3_candidates(css), f, ensure_ascii=False, indent=0)
        return ['요소 높이 · 종류를 먼저 재야 함: tools/style-diff.html?probe=1&probeonly=1&all=1280/light/base,768/light/base,375/light/base → out/p3-probe-result.json'], 1
    with open(pf, encoding='utf-8') as f:
        probe = json.load(f)
    nt, rec = snap_css(css, probe)
    by = {}
    for r in rec:
        by[r['why'].split(' · ')[0]] = by.get(r['why'].split(' · ')[0], 0) + 1
    rep.append(f'{FILES["home"]}: 눈금 밖 숫자 → 눈금 {len(rec)}곳 ' + ' · '.join(f'{k} {v}' for k, v in by.items()))
    rep += [f'  {r["sel"][:70]} | {r["prop"]}: {r["value"]} → {r["new"]}  ({r["why"]})' for r in rec]
    if not dry:
        write(FILES['home'], nt)
        ef = os.path.join(OUT, 'p3-edits.json')
        if os.path.exists(ef):
            with open(ef, encoding='utf-8') as f:
                rec = merge_edits(json.load(f), rec)
        with open(ef, 'w', encoding='utf-8') as f:
            json.dump(rec, f, ensure_ascii=False, indent=0)
        write_expected('p3', snap_pairs(rec, read(TOKENS)))
    return rep, 0


# ───────────────────────── P2: 같은 값 숫자 색 → 테마 토큰(spec §0-3) ─────────────────────────

import hashlib  # noqa: E402

COLOR_ROLE = [
    # 글자: 검정 글자 토큰 + 늘 흰색(--static-white). 반전 글자 --typography-white-*는 다크에서 검게 뒤집혀 제외
    (re.compile(r'^(?:color|fill|stroke|caret-color|text-decoration-color)$'), ('--typography-black-', '--static-white')),
    (re.compile(r'^background(?:-color)?$'), ('--bg-',)),
    (re.compile(r'^(?:border(?:-(?:top|right|bottom|left))?(?:-color)?|border-color|outline(?:-color)?)$'), ('--line-',)),
]
SKIP_COLOR_SEL = re.compile(r"data-theme|gx-page|data-ac")


def color_token(prop, color, light):
    want = css_color(color)
    if not want:
        return None
    pre = next((p for rx, p in COLOR_ROLE if rx.match(prop)), None)
    if not pre:
        return None
    for name, v in light.items():
        if name.startswith(pre) and css_color(resolve(name, light) or '') == want:
            return name
    return None


def link_colors(prop, value, light):
    out, depth, tok = [], 0, ''
    def flush():
        nonlocal tok
        if tok:
            t = color_token(prop, tok, light) if css_color(tok) else None
            out.append(f'var({t})' if t else tok)
            tok = ''
    for c in value:
        if depth == 0 and (c.isspace() or c == ','):
            flush(); out.append(c)
        else:
            depth += (c == '(') - (c == ')')
            tok += c
    flush()
    return ''.join(out)


def edit_id(sel, media, prop, value):
    return hashlib.sha1(f'{media}|{sel}|{prop}|{value}'.encode()).hexdigest()[:10]


def link_colors_css(css, light, skip_ids=()):
    edits, out = [], []
    for d in iter_decls(css):
        if d.prop.startswith('--') or (d.media and '@keyframes' in d.media) or SKIP_COLOR_SEL.search(d.selector or ''):
            continue
        nv = link_colors(d.prop.lower(), d.value, light)
        if nv == d.value:
            continue
        i = edit_id(d.selector, d.media, d.prop, d.value)
        if i in skip_ids:
            continue
        orig = css[d.start:d.end]
        k = orig.index(':')
        rest = orig[k + 1:]
        lead = len(rest) - len(rest.lstrip())
        edits.append((d.start, d.end, orig[:k + 1] + rest[:lead] + nv))
        out.append({'id': i, 'sel': d.selector, 'media': d.media, 'prop': d.prop, 'value': d.value, 'new': nv})
    return apply_edits(css, edits), out


def undo_edits(css, recs):
    """기록한 p2 바꾼 자리(선택자 · 미디어 · 속성 · 새 값이 그대로인 곳)를 원래 숫자 색으로 되돌린다."""
    want = {(r['sel'], r['media'], r['prop'], r['new']): r['value'] for r in recs}
    edits = []
    for d in iter_decls(css):
        v = want.get((d.selector, d.media, d.prop, d.value))
        if v is None:
            continue
        orig = css[d.start:d.end]
        k = orig.index(':')
        rest = orig[k + 1:]
        edits.append((d.start, d.end, orig[:k + 1] + rest[:len(rest) - len(rest.lstrip())] + v))
    return apply_edits(css, edits)


def p2(dry, revert=None):
    rep = []
    # 지금 home.css에서 지난번 p2가 바꾼 자리만 되돌린 뒤 다시 잇는다(옛 스냅숏으로 덮지 않음 — 그 뒤에 한 작업이 남음)
    ef = os.path.join(OUT, 'p2-edits.json')
    prior = json.load(open(ef, encoding='utf-8')) if os.path.exists(ef) else []
    base = undo_edits(read(FILES['home']), prior)
    light, _ = theme_values(read(TOKENS))
    light = {k: v for k, v in light.items() if not k.startswith('--color-')}
    light = link_targets(light, base)
    skip = set()
    revert = revert or (os.path.join(OUT, 'p2-revert.json') if os.path.exists(os.path.join(OUT, 'p2-revert.json')) else None)
    if revert:                      # 따로 주지 않으면 지난번 되돌린 목록(out/p2-revert.json)을 그대로 씀
        with open(revert, encoding='utf-8') as f:
            skip = set(json.load(f))
    nt, edits = link_colors_css(base, light, skip)
    rep.append(f'{FILES["home"]}: 같은 값 색 → 테마 토큰 {len(edits)}곳(되돌린 자리 {len(skip)})')
    if not dry:
        write(FILES['home'], nt)
        with open(os.path.join(OUT, 'p2-edits.json'), 'w', encoding='utf-8') as f:
            json.dump(edits, f, ensure_ascii=False, indent=0)
        write_expected('p2', [])
    return rep, 0


PHASES = {'p0': p0, 'p1': p1, 'p2': p2, 'p3': p3}


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument('phase', choices=sorted(PHASES))
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--revert', help='p2: 숫자로 되돌릴 바꾼 자리 id 목록(json)')
    a = ap.parse_args(argv)
    rep, bad = PHASES[a.phase](a.dry_run, a.revert) if a.phase == 'p2' else PHASES[a.phase](a.dry_run)
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, f'{a.phase}-report.txt'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(rep) + '\n')
    print('\n'.join(rep[:80]))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
