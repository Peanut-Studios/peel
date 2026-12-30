"""Cuts the fonts (Google Fonts, all OFL) down to the letters the game uses.
Usage: python3 tools/fonts.py <folder with the .ttf files named as below>"""
import subprocess, sys
FONTS = ['Bevan-Regular', 'LibreFranklin[wght]', 'Sancreek-Regular', 'Limelight-Regular', 'PoiretOne-Regular', 'Staatliches-Regular', 'Anton-Regular', 'KaushanScript-Regular', 'ArchivoBlack-Regular', 'Shrikhand-Regular', 'Gorditas-Bold', 'Righteous-Regular', 'Monoton-Regular', 'Audiowide-Regular', 'RubikGlitch-Regular', 'BlackOpsOne-Regular', 'AmaticSC-Bold', 'Unbounded[wght]', 'PlayfairDisplay[wght]', 'Kalam-Regular', 'CoveredByYourGrace', 'LaBelleAurore']
FULL = 'U+0020-007E,U+00D7,U+2018-201D,U+2026'
for f in FONTS:
    out = f.split('-')[0].split('[')[0]
    subprocess.run(['pyftsubset', f'{sys.argv[1]}/{f}.ttf', f'--unicodes={FULL}', '--flavor=woff2', '--layout-features=kern,liga,lnum', '--no-hinting', f'--output-file=game/assets/fonts/{out}.woff2'], check=True)
