"""hds_migrate.py 테스트 — python3 -m unittest test_hds_migrate -v (tools 폴더에서)"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hds_migrate as M  # noqa: E402


class RenameTest(unittest.TestCase):
    def test_rename_simultaneous(self):
        self.assertEqual(M.rename_tokens('var(--spacing-4) var(--spacing-8)'), 'var(--spacing-8) var(--spacing-16)')

    def test_rename_word_boundary(self):
        self.assertEqual(M.rename_tokens('var(--spacing-10) var(--spacing-12)'), 'var(--spacing-20) var(--spacing-24)')
        self.assertEqual(M.rename_tokens('var(--spacing-1)'), 'var(--spacing-2)')
        self.assertEqual(M.rename_tokens('var(--bg-strong-x)'), 'var(--bg-strong-x)')
        self.assertEqual(M.rename_tokens('var(--spacing-0-5)'), 'var(--spacing-1)')

    def test_rename_table_covers_spec(self):
        want = {
            '--spacing-0-5': '--spacing-1', '--spacing-1': '--spacing-2', '--spacing-2': '--spacing-4',
            '--spacing-3': '--spacing-6', '--spacing-4': '--spacing-8', '--spacing-5': '--spacing-10',
            '--spacing-6': '--spacing-12', '--spacing-8': '--spacing-16', '--spacing-10': '--spacing-20',
            '--spacing-12': '--spacing-24', '--spacing-16': '--spacing-32', '--spacing-20': '--spacing-40',
            '--radius-md': '--radius-sm', '--radius-sm': '--radius-xs',
            '--bg-strong': '--bg-ghost', '--bg-muted': '--bg-faint',
            '--interaction-text-hover': '--role-hover', '--interaction-text-pressed': '--role-pressed',
            '--font-regular': '--font-normal',
        }
        for st in ['success', 'warning', 'error', 'info']:
            want[f'--role-{st}-fg'] = f'--icon-{st}-color-round'
            want[f'--role-{st}-bg'] = f'--st-{st}-bg'
        for k, v in want.items():
            self.assertEqual(M.RENAME.get(k), v, k)

    def test_rename_leaves_definitions_of_other_names(self):
        self.assertEqual(M.rename_tokens('--line-layout: #EAEBEC;'), '--line-layout: #EAEBEC;')


class DeclTest(unittest.TestCase):
    def test_iter_decls_media_and_comments(self):
        css = '/* x{y:z} */\n.b{margin:4px}\n@media (max-width:767px){.a{padding:10px}}\n'
        ds = list(M.iter_decls(css))
        self.assertEqual([(d.selector, d.media, d.prop, d.value) for d in ds],
                         [('.b', None, 'margin', '4px'), ('.a', '(max-width:767px)', 'padding', '10px')])
        d = ds[1]
        self.assertEqual(css[d.start:d.end], 'padding:10px')

    def test_iter_decls_multiple_and_important(self):
        css = '.a, .b > i { color: red; padding: 1px 2px !important }'
        ds = list(M.iter_decls(css))
        self.assertEqual([(d.selector, d.prop, d.value) for d in ds],
                         [('.a, .b > i', 'color', 'red'), ('.a, .b > i', 'padding', '1px 2px !important')])

    def test_iter_decls_skips_strings_and_urls(self):
        css = ".a{background:url(data:image/svg+xml;utf8,<svg></svg>);content:'a;b{c}'}\n.c{gap:2px}"
        ds = list(M.iter_decls(css))
        self.assertEqual([d.prop for d in ds], ['background', 'content', 'gap'])
        self.assertEqual(ds[1].value, "'a;b{c}'")

    def test_iter_decls_keyframes_and_supports_nesting(self):
        css = '@supports (x:y){@media (min-width:1px){.a{gap:3px}}}'
        ds = list(M.iter_decls(css))
        self.assertEqual(ds[0].media, '(x:y) (min-width:1px)')

    def test_apply_edits(self):
        self.assertEqual(M.apply_edits('abcdef', [(4, 5, 'X'), (0, 1, 'Y')]), 'YbcdXf')


class VarTest(unittest.TestCase):
    def test_defined_vars(self):
        self.assertEqual(M.defined_vars(':root{--a:1px;--b-c: var(--a)} .x{--d:0}'), {'--a', '--b-c', '--d'})

    def test_undefined_vars(self):
        self.assertEqual(M.undefined_vars('a{x:var(--a) var(--zz, 1px) var(--b)}', {'--a', '--b'}), ['--zz'])

    def test_undefined_vars_js_style(self):
        self.assertEqual(M.undefined_vars("el.style.setProperty('--w', 1); x = `var(--q)`", set()), ['--q'])


class LinkNumberTest(unittest.TestCase):
    def test_link_spacing_equal_only(self):
        self.assertEqual(M.link_number('padding', '10px 16px'), '10px var(--spacing-8)')
        self.assertEqual(M.link_number('gap', '6px'), 'var(--spacing-3)')
        self.assertEqual(M.link_number('margin', '-8px'), 'calc(var(--spacing-4) * -1)')
        self.assertEqual(M.link_number('margin', '0 auto'), '0 auto')
        self.assertEqual(M.link_number('margin-top', '100px'), 'var(--spacing-50)')
        self.assertEqual(M.link_number('padding-left', '14px'), '14px')

    def test_link_radius(self):
        self.assertEqual(M.link_number('border-radius', '12px'), 'var(--radius-md)')
        self.assertEqual(M.link_number('border-radius', '10px'), '10px')
        self.assertEqual(M.link_number('border-radius', '999px'), 'var(--radius-full)')
        self.assertEqual(M.link_number('border-radius', '50%'), '50%')
        self.assertEqual(M.link_number('border-radius', '12px 12px 0 0'), 'var(--radius-md) var(--radius-md) 0 0')
        self.assertEqual(M.link_number('border-top-left-radius', '4px'), 'var(--radius-xs)')

    def test_link_font_size(self):
        self.assertEqual(M.link_number('font-size', '16px'), 'var(--text-16)')
        self.assertEqual(M.link_number('font-size', '13px'), '13px')
        self.assertEqual(M.link_number('font-size', '15px'), '15px')

    def test_link_border_width(self):
        self.assertEqual(M.link_number('border', '1px solid var(--line)'), 'var(--border-1) solid var(--line)')
        self.assertEqual(M.link_number('border-bottom-width', '2px'), 'var(--border-2)')
        self.assertEqual(M.link_number('outline', '2px solid var(--ac)'), 'var(--border-2) solid var(--ac)')
        self.assertEqual(M.link_number('border', '0'), '0')

    def test_skip_calc_var_fallback_and_important(self):
        self.assertEqual(M.link_number('padding', 'calc(100% - 24px)'), 'calc(100% - 24px)')
        self.assertEqual(M.link_number('padding', 'var(--spacing-7,28px) 8px'), 'var(--spacing-7,28px) var(--spacing-4)')
        self.assertEqual(M.link_number('padding', '8px !important'), 'var(--spacing-4) !important')
        self.assertEqual(M.link_number('width', '16px'), '16px')

    def test_p1_edits_skip_custom_props_and_keyframes(self):
        css = ':root{--top:76px}\n@keyframes k{from{margin-top:8px}}\n.a{padding:8px}'
        out, n = M.link_numbers_css(css)
        self.assertEqual(n, 1)
        self.assertEqual(out, ':root{--top:76px}\n@keyframes k{from{margin-top:8px}}\n.a{padding:var(--spacing-4)}')


LIGHT = {'--bg-surface': '#FFFFFF', '--bg-page': '#F7F7F8', '--typography-black-100': '#171719',
         '--typography-white-100': '#FFFFFF', '--line-layout': '#EAEBEC', '--line-outline': '#E1E2E4',
         '--brand-hunet-red': '#FA2E43', '--color-gray-100': '#F7F7F8', '--static-white': '#FFFFFF',
         '--typography-white-60': 'rgba(255,255,255,.6)'}


class SnapApplyTest(unittest.TestCase):
    """P3 — 파일에 적용(snap_css) · 측정 대상(p3_candidates) · 비교 기대 목록(snap_pairs)"""
    CSS = (".card{padding:10px 18px;border-radius:10px}\n"
           ".btn-x{padding:10px}\n"
           ".lnb a{font-size:13px}\n.t{font-size:15px;margin:-6px 0 -10px}\n"
           ".ok{padding:8px;border-radius:12px;--k:10px}\n.gx-page{padding:10px}\n"
           "@keyframes a{0%{margin-top:10px}}\n")

    def test_snap_css_uses_probe_height_and_control_rule(self):
        d = next(x for x in M.iter_decls(self.CSS) if x.prop == 'border-radius' and x.selector == '.card')
        probe = {M.edit_id(d.selector, d.media, d.prop, d.value): {'h': 120, 'tags': ['DIV']}}
        out, rec = M.snap_css(self.CSS, probe)
        self.assertIn('.card{padding:var(--spacing-4) var(--spacing-8);border-radius:var(--radius-md)}', out)
        self.assertIn('.btn-x{padding:var(--spacing-6) var(--spacing-4)}', out)   # 버튼류 위아래 10 → 12
        self.assertIn('.t{font-size:var(--text-16);margin:-6px 0 calc(var(--spacing-4) * -1)}', out)   # 6 = 눈금 안
        for keep in ('.lnb a{font-size:13px}', '.ok{padding:8px;border-radius:12px;--k:10px}', '.gx-page{padding:10px}', '0%{margin-top:10px}'):
            self.assertIn(keep, out)
        self.assertEqual(len(rec), 5)
        self.assertTrue(all({'id', 'sel', 'prop', 'value', 'new', 'why'} <= set(r) for r in rec))

    def test_radius_without_probe_goes_to_nearest(self):
        out, _ = M.snap_css('.a{border-radius:10px}', {})
        self.assertEqual(out, '.a{border-radius:var(--radius-sm)}')

    def test_unmeasured_radius_uses_rule_height(self):
        """화면에서 못 잰 규칙 = 같은 규칙의 height(px)로 역할을 정함"""
        out, _ = M.snap_css('.b{border-radius:10px;height:52px}\n.c{height:6px;border-radius:3px}\n.d{height:auto;border-radius:10px}', {})
        self.assertIn('.b{border-radius:var(--radius-md);height:52px}', out)
        self.assertIn('.c{height:6px;border-radius:var(--radius-full)}', out)
        self.assertIn('.d{height:auto;border-radius:var(--radius-sm)}', out)

    def test_rerun_keeps_earlier_edit_records(self):
        """p3를 다시 돌려 새로 바꾼 곳이 0이어도 지난번 기록(비교 기대 목록의 근거)은 남음"""
        old = [{'id': 'a', 'new': '1'}, {'id': 'b', 'new': '2'}]
        self.assertEqual(M.merge_edits(old, []), old)
        self.assertEqual(M.merge_edits(old, [{'id': 'b', 'new': '9'}, {'id': 'c', 'new': '3'}]),
                         [{'id': 'a', 'new': '1'}, {'id': 'b', 'new': '9'}, {'id': 'c', 'new': '3'}])

    def test_candidates_skip_vars_keyframes_and_on_scale(self):
        sels = {(c['sel'], c['prop']) for c in M.p3_candidates(self.CSS)}
        self.assertEqual(sels, {('.card', 'padding'), ('.card', 'border-radius'), ('.btn-x', 'padding'),
                                ('.t', 'font-size'), ('.t', 'margin')})

    def test_snap_pairs_resolve_to_px_per_longhand(self):
        tokens = ':root{--spacing-4:8px;--spacing-6:12px;--radius-md:12px;--text-16:16px}'
        rec = [{'prop': 'padding', 'value': '10px', 'new': 'var(--spacing-6) var(--spacing-4)'},
               {'prop': 'margin-top', 'value': '-10px', 'new': 'calc(var(--spacing-4) * -1)'},
               {'prop': 'border-radius', 'value': '10px', 'new': 'var(--radius-md)'},
               {'prop': 'font-size', 'value': '15px', 'new': 'var(--text-16)'}]
        pairs = {(p['prop'], p['from'], p['to']) for p in M.snap_pairs(rec, tokens)}
        for want in [('padding-top', '10px', '12px'), ('padding-left', '10px', '8px'), ('margin-top', '-10px', '-8px'),
                     ('border-top-left-radius', '10px', '12px'), ('font-size', '15px', '16px')]:
            self.assertIn(want, pairs)


class SnapTest(unittest.TestCase):
    """P3 — 눈금 밖 숫자를 HDS 눈금으로(설계 §7-1 ~ §7-3, 사용자 승인 결정 ①)"""
    def test_nearest_spacing_table(self):
        for a, b in [(3, 2), (5, 4), (7, 6), (9, 8), (10, 8), (11, 12), (14, 12), (18, 16), (22, 20), (28, 24),
                     (36, 32), (44, 40), (56, 48), (72, 64), (30, 32), (52, 48), (62, 64), (68, 64), (76, 80), (84, 80)]:
            self.assertEqual(M.nearest(a, M.SPACE_SCALE), b, a)

    def test_tie_goes_up_only_when_asked(self):
        self.assertEqual(M.nearest(10, M.SPACE_SCALE, tie_up=True), 12)
        self.assertEqual(M.nearest(14, M.SPACE_SCALE, tie_up=True), 16)
        self.assertEqual(M.nearest(11, M.SPACE_SCALE, tie_up=True), 12)
        self.assertEqual(M.nearest(9, M.SPACE_SCALE, tie_up=True), 8)

    def test_snap_spacing_control_vertical_padding_goes_up(self):
        self.assertEqual(M.snap_spacing('padding', '10px 14px', False), 'var(--spacing-4) var(--spacing-6)')
        self.assertEqual(M.snap_spacing('padding', '10px 14px', True), 'var(--spacing-6) var(--spacing-6)')
        self.assertEqual(M.snap_spacing('padding', '10px', True), 'var(--spacing-6) var(--spacing-4)')
        self.assertEqual(M.snap_spacing('padding', '10px 14px 18px', True), 'var(--spacing-6) var(--spacing-6) var(--spacing-10)')
        self.assertEqual(M.snap_spacing('padding-top', '10px', True), 'var(--spacing-6)')
        self.assertEqual(M.snap_spacing('padding-left', '10px', True), 'var(--spacing-4)')
        self.assertEqual(M.snap_spacing('margin-top', '10px', True), 'var(--spacing-4)')

    def test_snap_spacing_keeps_what_spec_keeps(self):
        self.assertEqual(M.snap_spacing('margin', '-10px auto', False), 'calc(var(--spacing-4) * -1) auto')
        self.assertEqual(M.snap_spacing('gap', 'calc(10px + 2px)', False), 'calc(10px + 2px)')
        self.assertEqual(M.snap_spacing('padding', '9.84px', False), '9.84px')        # 소수 = 계산해 둔 값
        self.assertEqual(M.snap_spacing('padding', '1px 120px', False), '1px 120px')    # 1 이하 · 100 넘음
        self.assertEqual(M.snap_spacing('padding', 'var(--spacing-8) 10px', False), 'var(--spacing-8) var(--spacing-4)')
        self.assertEqual(M.snap_spacing('padding', '10px!important', False), 'var(--spacing-4)!important')

    def test_radius_target_by_role(self):
        self.assertEqual(M.radius_target(10, 40), 'sm')      # 버튼 · 입력칸 · 칩(높이 48 이하)
        self.assertEqual(M.radius_target(6, 20), 'xs')       # 작은 배지 · 표시(24 이하)
        self.assertEqual(M.radius_target(14, 300), 'md')     # 카드 · 썸네일 · 패널
        self.assertEqual(M.radius_target(18, 300), 'xl')     # 크게 둥근 큰 면(16 이상) = 큰 카드 · 시트
        self.assertEqual(M.radius_target(10, None), 'sm')    # 화면에 안 나옴 = 가까운 값, 같으면 작은 쪽
        self.assertEqual(M.radius_target(6, None), 'xs')
        self.assertEqual(M.radius_target(2, 4), 'full')      # 아주 작은 막대 = 지금 모양(끝이 둥근 막대)
        self.assertEqual(M.radius_target(3, 40), 'xs')
        self.assertEqual(M.radius_target(24, 56), 'xl')      # 20 이상은 역할 밖 = 가까운 값
        self.assertEqual(M.radius_target(29, 56), '2xl')
        self.assertEqual(M.radius_target(1, 40), None)

    def test_round_pill_stays_full(self):
        """지금 양 끝이 완전히 둥근 요소(모서리 × 2 ≥ 높이, 네 모서리 같음) = 알약 · 동그라미 모양 그대로 full"""
        self.assertEqual(M.snap_radius('10px', 20), 'var(--radius-full)')       # 알림 개수 배지(높이 20)
        self.assertEqual(M.snap_radius('14px', 28), 'var(--radius-full)')
        self.assertEqual(M.snap_radius('10px', 40), 'var(--radius-sm)')         # 덜 둥근 버튼은 역할대로
        self.assertEqual(M.snap_radius('29px 29px var(--radius-lg) var(--radius-lg)', 48),
                         'var(--radius-2xl) var(--radius-2xl) var(--radius-lg) var(--radius-lg)')   # 모서리마다 다르면 역할 · 가까운 값

    def test_snap_radius_value(self):
        self.assertEqual(M.snap_radius('10px 10px 0 0', 300), 'var(--radius-md) var(--radius-md) 0 0')
        self.assertEqual(M.snap_radius('50%', 40), '50%')
        self.assertEqual(M.snap_radius('var(--radius-sm) 6px', 20), 'var(--radius-sm) var(--radius-xs)')

    def test_snap_font(self):
        self.assertEqual(M.snap_font('.pk-msk .msk', '15px'), 'var(--text-16)')
        self.assertEqual(M.snap_font('.mb-nm>b,.mb-ocp', '17px'), 'var(--text-16)')
        self.assertEqual(M.snap_font('.mh-hero h1', '26px'), 'var(--text-24)')
        self.assertEqual(M.snap_font('.fo', '13px'), 'var(--text-14)')        # 글자 14~24 규칙
        self.assertEqual(M.snap_font('.lnb a', '13px'), '13px')               # 왼쪽 메뉴 13 = 사용자 지정 예외
        self.assertEqual(M.snap_font('.nbadge', '11px'), '11px')              # 12 밑 = 배지 숫자 · 아이콘 안 글자
        self.assertEqual(M.snap_font('.x', '16px'), '16px')


class MigrationTest(unittest.TestCase):
    def test_rename_tokens_with_table(self):
        self.assertEqual(M.rename_tokens('a:var(--x);b:var(--xy)', {'--x': '--y'}), 'a:var(--y);b:var(--xy)')

    def test_pending_migrations_skip_applied(self):
        migs = [{'id': 'f367d8b→04ac761', 'rename': {}}, {'id': '04ac761→abc1234', 'rename': {'--x': '--y'}}]
        applied = {'css/home.css': ['f367d8b→04ac761']}
        self.assertEqual([m['id'] for m in M.pending(applied, 'css/home.css', migs)], ['04ac761→abc1234'])
        self.assertEqual([m['id'] for m in M.pending(applied, 'css/concepts.css', migs)], ['f367d8b→04ac761', '04ac761→abc1234'])


class P2RerunTest(unittest.TestCase):
    def test_undo_edits_restores_recorded_values(self):
        rec = {'id': M.edit_id('.a', None, 'color', '#fff'), 'sel': '.a', 'media': None, 'prop': 'color', 'value': '#fff', 'new': 'var(--static-white)'}
        css = '.a{color:var(--static-white)}.b{color:var(--static-white)}'
        self.assertEqual(M.undo_edits(css, [rec]), '.a{color:#fff}.b{color:var(--static-white)}')

    def test_rerun_on_current_file_keeps_later_work(self):
        # p2는 지금 home.css 위에서 다시 돈다(옛 스냅숏으로 덮지 않음) — 그 뒤에 더한 규칙이 남아야 함
        light = {'--static-white': '#FFFFFF'}
        css1, ed = M.link_colors_css('.a{color:#fff}', light)
        later = css1 + '.new{padding:4px}'
        css2, ed2 = M.link_colors_css(M.undo_edits(later, ed), light)
        self.assertEqual(css2, '.a{color:var(--static-white)}.new{padding:4px}')
        self.assertEqual([e['id'] for e in ed2], [e['id'] for e in ed])
        css3, _ = M.link_colors_css(M.undo_edits(later, ed), light, {ed[0]['id']})
        self.assertEqual(css3, '.a{color:#fff}.new{padding:4px}')


class ColorTest(unittest.TestCase):
    def test_scoped_redefined_token_is_not_link_target(self):
        # HU가 부품 안에서 다시 정의한 토큰(.dtp 안 --bg-surface = 회색)은 같은 값이어도 잇지 않음
        css = (":root{--a:#fff}[data-theme='dark']{--b:#000}html[data-theme='dark']{--c:#111}"
               ".dtp>:not(.dtp-h){--bg-surface:var(--dtp-s)}[data-theme='dark'] .cv-doc{--x:#fff}")
        self.assertEqual(M.scoped_tokens(css), {'--bg-surface', '--x'})
        t = M.link_targets({'--bg-surface': '#FFFFFF', '--static-white': '#FFFFFF'}, css)
        self.assertEqual(t, {'--static-white': '#FFFFFF'})
        self.assertEqual(M.color_token('background', '#fff', t), None)

    def test_color_role(self):
        self.assertEqual(M.color_token('background', '#FFFFFF', LIGHT), '--bg-surface')
        self.assertEqual(M.color_token('background-color', '#fff', LIGHT), '--bg-surface')
        self.assertEqual(M.color_token('color', '#171719', LIGHT), '--typography-black-100')
        self.assertEqual(M.color_token('border-bottom-color', '#EAEBEC', LIGHT), '--line-layout')
        self.assertEqual(M.color_token('border', '#E1E2E4', LIGHT), '--line-outline')
        self.assertIsNone(M.color_token('color', '#FA2E43', LIGHT))
        self.assertIsNone(M.color_token('background', '#F7F7F9', LIGHT))
        self.assertIsNone(M.color_token('width', '#FFFFFF', LIGHT))

    def test_white_text_is_static_not_inverse(self):
        # 숫자로 쓴 흰 글자 = 사진 · 색 면 위 → 다크에서도 흰색(--static-white). 반전 글자(--typography-white-*)는 다크에서 검게 뒤집혀 잇지 않음
        self.assertEqual(M.color_token('color', '#fff', LIGHT), '--static-white')
        self.assertEqual(M.color_token('fill', '#FFFFFF', LIGHT), '--static-white')
        self.assertIsNone(M.color_token('color', 'rgba(255,255,255,.6)', LIGHT))

    def test_link_colors_value(self):
        self.assertEqual(M.link_colors('border', '1px solid #EAEBEC', LIGHT), '1px solid var(--line-layout)')
        self.assertEqual(M.link_colors('background', 'linear-gradient(#fff, #000)', LIGHT), 'linear-gradient(#fff, #000)')
        self.assertEqual(M.link_colors('color', 'var(--x, #171719)', LIGHT), 'var(--x, #171719)')

    def test_color_skip(self):
        css = (":root{--x:#fff}\n[data-theme='dark'] .a{background:#fff}\nbody.gx-page .b{color:#171719}\n"
               "html[data-ac=blue] .c{color:#171719}\n.d{background:#fff}")
        out, edits = M.link_colors_css(css, LIGHT)
        self.assertTrue(out.endswith('.d{background:var(--bg-surface)}'))
        self.assertEqual(len(edits), 1)
        self.assertEqual(edits[0]['sel'], '.d')
        self.assertEqual(edits[0]['prop'], 'background')

    def test_color_revert(self):
        css = '.a{color:#171719}\n.b{color:#171719}'
        out, edits = M.link_colors_css(css, LIGHT, skip_ids={edits_id for edits_id in [M.edit_id('.a', None, 'color', '#171719')]})
        self.assertEqual(out, '.a{color:#171719}\n.b{color:var(--typography-black-100)}')


class ThemeValuesTest(unittest.TestCase):
    def test_scoped_dark_override_is_not_theme_value(self):
        css = (":root{--a:#111}\n[data-theme='dark']{--a:#EEE}\n"
               "[data-theme='dark'] .doc{--a:#111}\n.x[data-theme='dark']{--a:#000}")
        light, dark = M.theme_values(css)
        self.assertEqual(light['--a'], '#111')
        self.assertEqual(dark['--a'], '#EEE')

    def test_html_and_root_dark_selectors(self):
        light, dark = M.theme_values(":root{--a:1px}\nhtml[data-theme='dark']{--a:2px}\n:root[data-theme=\"dark\"]{--b:3px}")
        self.assertEqual(dark['--a'], '2px')
        self.assertEqual(dark['--b'], '3px')


if __name__ == '__main__':
    unittest.main()
