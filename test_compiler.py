import unittest
from compiler import compile_css

class CompilerTests(unittest.TestCase):
    def test_color_and_size(self):
        out=compile_css('.a { width: 100px; background: #112233; }')
        self.assertIn('100.000f',out)
        self.assertIn('Color{17,34,51,255}',out)
    def test_hover(self):
        self.assertIn('Color{255,255,255,255}',compile_css('.a{} .a:hover{background:white;}'))
    def test_unsupported(self):
        with self.assertRaises(ValueError): compile_css('.a{display:grid;}')
    def test_cascade(self):
        self.assertIn('Color{0,0,0,255}',compile_css('.a{background:white;background-color:black;}'))
if __name__=='__main__': unittest.main()
