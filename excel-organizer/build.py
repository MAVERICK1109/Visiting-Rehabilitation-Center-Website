import os
import re

html_path = 'index.html'
css_path = 'styles.css'
js_xlsx_path = 'xlsx.full.min.js'
js_app_path = 'app.js'
output_path = '무설치_엑셀정리기.html'

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

with open(js_xlsx_path, 'r', encoding='utf-8') as f:
    js_xlsx = f.read()

with open(js_app_path, 'r', encoding='utf-8') as f:
    js_app = f.read()

# Replace CSS
html = re.sub(r'<link rel="stylesheet" href="styles\.css">', f'<style>{css}</style>', html)

# Replace JS
html = re.sub(r'<script src="xlsx\.full\.min\.js"></script>', f'<script>{js_xlsx}</script>', html)
html = re.sub(r'<script src="app\.js"></script>', f'<script>{js_app}</script>', html)

with open(output_path, 'w', encoding='utf-8') as f:
    f.write(html)

print(f"Successfully created {output_path}")
