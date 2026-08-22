import re

with open("index.html", "r", encoding="utf-8") as f:
    html = f.read()

# Naive extraction - we want everything between </nav> and <footer>
match = re.search(r'</nav>(.*?)<footer', html, re.DOTALL)

def to_jsx(html_str):
    html_str = html_str.replace('class=', 'className=')
    html_str = html_str.replace('style="', 'style={{') 
    # Fix some common unclosed tags
    html_str = re.sub(r'<img(.*?)(?<!/)>', r'<img\1 />', html_str)
    html_str = re.sub(r'<input(.*?)(?<!/)>', r'<input\1 />', html_str)
    html_str = re.sub(r'<hr(.*?)(?<!/)>', r'<hr\1 />', html_str)
    html_str = re.sub(r'<br(.*?)(?<!/)>', r'<br\1 />', html_str)
    html_str = re.sub(r'style=\{\{(.*?)\}\}', '', html_str) # Strip inline styles to prevent jsx errors
    return html_str

if match:
    home_jsx = to_jsx(match.group(1))
    with open("web/src/pages/Home.tsx", "w", encoding="utf-8") as f:
        f.write(f'export default function Home() {{\n  return (\n    <div className="home-container">\n      {home_jsx}\n    </div>\n  );\n}}')
else:
    print("Could not find content between </nav> and <footer")

