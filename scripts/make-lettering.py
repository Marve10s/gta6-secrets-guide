import json
import re
import sys
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

font_path, entries_path, out_path, *extra_phrases = sys.argv[1:]
font = TTFont(font_path)
glyph_set = font.getGlyphSet()
glyph_order = font.getGlyphOrder()
cap_height = font["OS/2"].sCapHeight
hb_font = hb.Font(hb.Face(Path(font_path).read_bytes()))

regions = re.findall(r'region: "([^"]+)"', Path(entries_path).read_text())
words = sorted({word for phrase in [*regions, *extra_phrases] for word in phrase.split()})


def outline(word):
    buffer = hb.Buffer()
    buffer.add_str(word)
    buffer.guess_segment_properties()
    hb.shape(hb_font, buffer, {"kern": True, "liga": False})
    pen = SVGPathPen(glyph_set, ntos=lambda value: str(round(value)))
    cursor = 0
    for info, position in zip(buffer.glyph_infos, buffer.glyph_positions):
        shifted = TransformPen(pen, (1, 0, 0, -1, cursor + position.x_offset, cap_height))
        glyph_set[glyph_order[info.codepoint]].draw(shifted)
        cursor += position.x_advance
    return {"width": cursor, "path": pen.getCommands()}


body = json.dumps({word: outline(word) for word in words}, indent=2)
Path(out_path).write_text(
    f"export const letteringHeight = {cap_height};\n\n"
    f"export const letteringWords: Record<string, {{ width: number; path: string }}> = {body};\n"
)
print(len(words), "words", Path(out_path).stat().st_size, "bytes")
