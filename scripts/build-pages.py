from pathlib import Path
import shutil,re
source=Path('dist');dest=Path('_site');prefix='/charma-by-dr-navya';origin='https://jaseelamp.github.io'+prefix
shutil.copytree(source,dest,dirs_exist_ok=True)
for p in dest.rglob('*'):
 if p.suffix not in ('.html','.css','.js') or 'vendor' in p.parts:continue
 s=p.read_text()
 s=s.replace('https://charma-by-dr-navya.dapper-mug-8303.chatgpt.site',origin)
 # Prefix root-relative references while retaining relative module imports.
 s=re.sub(r'''(["'])/(?!/)(?=(?:assets/|css/|js/|webgl/|treatments/|[a-z-]+\.html))''',lambda m:m[1]+prefix+'/',s)
 p.write_text(s)
(dest/'.nojekyll').touch()
print('Built GitHub Pages site at',origin+'/')
