import re

with open("index.html", "r", encoding="utf-8") as f:
    html = f.read()

# Naive extraction
nav_match = re.search(r'(<nav.*?</nav>)', html, re.DOTALL)
footer_match = re.search(r'(<footer.*?</footer>)', html, re.DOTALL)

def to_jsx(html_str):
    html_str = html_str.replace('class=', 'className=')
    html_str = html_str.replace('style="', 'style={{') # Very naive, just a start
    # Fix some common unclosed tags
    html_str = re.sub(r'<img(.*?)(?<!/)>', r'<img\1 />', html_str)
    html_str = re.sub(r'<input(.*?)(?<!/)>', r'<input\1 />', html_str)
    html_str = re.sub(r'<hr(.*?)(?<!/)>', r'<hr\1 />', html_str)
    html_str = re.sub(r'<br(.*?)(?<!/)>', r'<br\1 />', html_str)
    # Fix inline styles (very naive, usually fails but we try)
    html_str = re.sub(r'style=\{\{(.*?)\}\}', '', html_str) # Strip styles for simplicity
    html_str = html_str.replace('href="index.html"', 'to="/"')
    html_str = html_str.replace('href="events.html"', 'to="/events"')
    html_str = html_str.replace('href="blog.html"', 'to="/blog"')
    return html_str

import os
os.makedirs("web/src/components", exist_ok=True)
os.makedirs("web/src/pages", exist_ok=True)

if nav_match:
    nav_jsx = to_jsx(nav_match.group(1))
    with open("web/src/components/Header.tsx", "w", encoding="utf-8") as f:
        f.write(f'import {{ Link }} from "react-router-dom";\n\nexport default function Header() {{\n  return (\n    {nav_jsx}\n  );\n}}')

if footer_match:
    footer_jsx = to_jsx(footer_match.group(1))
    with open("web/src/components/Footer.tsx", "w", encoding="utf-8") as f:
        f.write(f'import {{ Link }} from "react-router-dom";\n\nexport default function Footer() {{\n  return (\n    {footer_jsx}\n  );\n}}')

