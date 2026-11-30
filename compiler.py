"""Compile a limited CSS subset to standalone raylib C++ source."""
import argparse
import re
from pathlib import Path

def compile_css(css):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    rules = {}
    pos = 0
    for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', css):
        if css[pos:m.start()].strip(): raise ValueError("Invalid CSS")
        pos = m.end()
        selector = m[1].strip()
        if not re.fullmatch(r'\.[a-zA-Z0-9_-]+(?::hover)?', selector):
            raise ValueError("Unsupported selector: " + selector)
        props = rules.setdefault(selector, {})
        for declaration in m[2].split(';'):
            if not declaration.strip(): continue
            key, value = map(str.strip, declaration.split(':', 1))
            if key not in ('width','height','background','background-color','border-radius','color'):
                raise ValueError("Unsupported property: " + key)
            props['background' if key=='background-color' else key] = value
    if css[pos:].strip(): raise ValueError("Invalid CSS")
    def px(v):
        if not re.fullmatch(r'\d+(?:\.\d+)?px', v): raise ValueError("Expected px value: " + v)
        return float(v[:-2])
    def color(v):
        v = {'white':'#ffffff','black':'#000000','transparent':'#00000000'}.get(v,v)
        if not re.fullmatch(r'#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?',v): raise ValueError("Unsupported color: "+v)
        v = v[1:]
        if len(v)==6: v+='ff'
        return 'Color{'+','.join(str(int(v[i:i+2],16)) for i in range(0,8,2))+'}'
    lines = ['#include "raylib.h"', 'int main(){', 'InitWindow(800, 600, "NTH Native");', 'SetTargetFPS(60);', 'while(!WindowShouldClose()){', 'BeginDrawing();', 'ClearBackground(Color{20,20,20,255});']
    y = 20
    for name,p in rules.items():
        if name.endswith(':hover'):
            if name[:-6] not in rules: raise ValueError("Hover requires base rule")
            continue
        w,h = px(p.get('width','200px')),px(p.get('height','48px'))
        r = px(p.get('border-radius','0px'))
        bg = color(p.get('background','#333333'))
        hover = rules.get(name+':hover',{})
        if set(hover)-{'background'}: raise ValueError("Only hover background is supported")
        hb = color(hover.get('background',p.get('background','#333333')))
        fg = color(p.get('color','white'))
        rounding = min(1,2*r/min(w,h)) if min(w,h)>0 else 0
        lines += ['{',f'Rectangle rect{{20,{y:.3f}f,{w:.3f}f,{h:.3f}f}};',f'DrawRectangleRounded(rect,{rounding:.6f}f,16,CheckCollisionPointRec(GetMousePosition(),rect)?{hb}:{bg});',f'DrawText("{name[1:]}",30,{int(y+8)},20,{fg});','}']
        y += h+12
    lines += ['EndDrawing();','}','CloseWindow();','return 0;','}']
    return '\n'.join(lines)+'\n'

if __name__ == '__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('input',type=Path)
    parser.add_argument('-o','--output',type=Path,default=Path('generated.cpp'))
    args=parser.parse_args()
    args.output.write_text(compile_css(args.input.read_text(encoding='utf-8')),encoding='utf-8')
