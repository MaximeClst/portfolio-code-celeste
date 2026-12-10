import sys, json
from playwright.sync_api import sync_playwright
axe = open(sys.argv[1]).read()
urls = sys.argv[2:]
with sync_playwright() as p:
    b = p.chromium.launch()
    for vp in ({"width":1280,"height":900},{"width":390,"height":844}):
        pg = b.new_page(viewport=vp)
        for u in urls:
            pg.goto(u, wait_until="networkidle")
            pg.add_script_tag(content=axe)
            r = pg.evaluate("axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})")
            v = r["violations"]
            print(vp["width"], u, "violations:", len(v), [(x["id"], len(x["nodes"])) for x in v])
        pg.close()
    b.close()
