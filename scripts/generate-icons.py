#!/usr/bin/env python3
"""Gera os ícones PWA (PNG) por código, só com a biblioteca padrão.
Desenho: gota de água azul-clara sobre o azul da marca (#01579b), sem imagens de terceiros.
Corre no build da Vercel (ver vercel.json) e localmente:
  python3 scripts/generate-icons.py
Os PNG gerados não são commitados (ver .gitignore)."""
import pathlib, struct, zlib

BG = (1, 87, 155, 255)
FG = (41, 182, 246, 255)
TRANSPARENT = (0, 0, 0, 0)
def _gota(u, v):
    # ponta em cima + corpo redondo em baixo (forma de gota)
    if ((u - 0.5) / 0.26) ** 2 + ((v - 0.62) / 0.26) ** 2 <= 1:
        return True
    if 0.14 <= v <= 0.62:
        largura = 0.26 * (v - 0.14) / 0.48
        return abs(u - 0.5) <= largura
    return False

def pixel(x, y, size, maskable):
    u, v = x / size, y / size
    if not maskable:
        r = 0.22
        cx, cy = min(max(u, r), 1 - r), min(max(v, r), 1 - r)
        if (u - cx) ** 2 + (v - cy) ** 2 > r ** 2:
            return TRANSPARENT
    scale = 0.78 if maskable else 1.0
    pu, pv = 0.5 + (u - 0.5) / scale, 0.5 + (v - 0.5) / scale
    return FG if _gota(pu, pv) else BG

def write_png(path, size, maskable=False):
    ss = 2
    raw = bytearray()
    for y in range(size):
        raw.append(0)
        for x in range(size):
            acc = [0, 0, 0, 0]
            for dy in range(ss):
                for dx in range(ss):
                    c = pixel(x + (dx + 0.5) / ss, y + (dy + 0.5) / ss, size, maskable)
                    for i in range(4):
                        acc[i] += c[i]
            raw.extend(v // (ss * ss) for v in acc)
    def chunk(tag, data):
        return (struct.pack(">I", len(data)) + tag + data
                + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF))
    png = (b"\x89PNG\r\n\x1a\n"
           + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0))
           + chunk(b"IDAT", zlib.compress(bytes(raw), 9))
           + chunk(b"IEND", b""))
    path.write_bytes(png)
    print(path, size, len(png), "bytes")

def main():
    icons = pathlib.Path(__file__).resolve().parent.parent / "icons"
    icons.mkdir(exist_ok=True)
    write_png(icons / "icon-192.png", 192)
    write_png(icons / "icon-512.png", 512)
    write_png(icons / "icon-maskable-512.png", 512, maskable=True)
    write_png(icons / "apple-touch-icon.png", 180)

if __name__ == "__main__":
    main()
