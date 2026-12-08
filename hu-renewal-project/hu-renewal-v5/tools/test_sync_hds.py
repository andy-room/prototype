"""sync-hds.py 테스트 — python3 -m unittest test_sync_hds -v (tools 폴더에서)"""
import importlib.util
import os
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))


def load():
    spec = importlib.util.spec_from_file_location('sync_hds', os.path.join(HERE, 'sync-hds.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


FAKE = {
    'atomic': "/* atomic */\n:root {\n  --color-gray-100: #F7F7F8;\n}\n",
    'colors': (
        "/* colors */\n:root {\n  --bg-ghost: #F4F4F5;\n}\n\n"
        "@media (prefers-color-scheme: dark) {\n  :root:not([data-theme='light']) {\n    --bg-ghost: #1B1C1E;\n  }\n}\n\n"
        "[data-theme='dark'] {\n  --bg-ghost: #1B1C1E;\n}\n"
    ),
    'typography': (
        "@import './atomic.css';\n:root {\n"
        "  --font-default: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;\n"
        "  --font-number: 'SUIT', 'Pretendard', sans-serif;\n}\n"
    ),
    'spacing': ":root { --spacing-50: 100px; }\n",
    'radius': ":root { --radius-xs: 4px; }\n",
    'border': ":root { --border-1: 1px; }\n",
    'shadow': ":root { --shadow-xs: 0 1px 2px rgba(0,0,0,.05); }\n",
    'breakpoints': ":root { --bp-md: 768px; }\n",
    'size': ":root { --icon-12: 12px; }\n",
}


class TransformTest(unittest.TestCase):
    def setUp(self):
        self.out = load().transform(dict(FAKE), '04ac761', '2026-12-08')

    def test_drops_prefers_color_scheme_block(self):
        self.assertNotIn('prefers-color-scheme', self.out)
        self.assertNotIn(":root:not([data-theme='light'])", self.out)

    def test_keeps_data_theme_dark(self):
        self.assertIn("[data-theme='dark'] {\n  --bg-ghost: #1B1C1E;\n}", self.out)

    def test_font_stacks(self):
        self.assertIn("--font-default: 'Pretendard Variable', 'Pretendard'", self.out)
        self.assertIn("--font-number: 'SUIT Variable', 'SUIT', 'Pretendard Variable', 'Pretendard'", self.out)

    def test_order_and_header(self):
        first = self.out.split('*/', 1)[0]
        self.assertIn('andy-room/hds', first)
        self.assertIn('04ac761', first)
        marks = ['--color-gray-100', '--bg-ghost', '--font-default', '--spacing-50', '--radius-xs',
                 '--border-1', '--shadow-xs', '--bp-md', '--icon-12']
        pos = [self.out.index(m) for m in marks]
        self.assertEqual(pos, sorted(pos))

    def test_drops_import_lines(self):
        self.assertNotIn('@import', self.out)


if __name__ == '__main__':
    unittest.main()
