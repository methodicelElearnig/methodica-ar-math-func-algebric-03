#!/usr/bin/env python3
"""Re-encode the unit's clips to <= 500 kbps (BOOT-AND-RESUME-HARDENING §2.5), downsized to 2 x the box
each one is drawn in (cover rule, never upscaled, a shrink under 10 % skipped). Silent clips stay silent.

The encoder line is methodica-science-air-uses-01's (OPTIMIZATION-REPORT 2026-11-29):
    libx264 -profile:v high -preset slow -crf 24 -maxrate 440k -bufsize 880k -pix_fmt yuv420p
    -movflags +faststart -an
SSIM is measured against the original scaled to the output frame (ffmpeg ssim filter, "All").
The files keep their NAMES: this unit has never been deployed to the MOE CDN. After the first
deployment a changed clip needs a new name (guide §15.2 rule 6).

Boxes: the largest drawn box per clip, design px, from _test/measure-boxes.js (2026-12-13, 16:9 and 4:3).
Copied from methodica-math-intro-func-03/docs-and-tools/reencode-clips.py (2026-12-13) for func-algebric-03.
Never shipped (docs-and-tools/ is outside the package allowlist). Run from the unit root:

    python -I docs-and-tools/reencode-clips.py --dry-run [--only NAME ...]
    python -I docs-and-tools/reencode-clips.py --apply   [--only NAME ...]
"""
import json, re, shutil, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VIDEO = ROOT / 'unit-assets' / 'video'
ROWS_OUT = ROOT / 'docs-and-tools' / 'reencode-clip-rows.md'
MIN_SHRINK = 0.90
ENC = ['-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '24', '-maxrate', '440k',
       '-bufsize', '880k', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an']
MAXRATE = {'dog-cage.mp4': 800}   # dog-cage (30 fps, cage bars): SSIM 0.950 at 440k, 0.966 at 600k, 0.976 at 800k - the lowest cap at the 0.974 floor


def enc_for(name):
    mr = MAXRATE.get(name)
    if not mr:
        return ENC
    e = list(ENC)
    e[e.index('-maxrate') + 1] = f'{mr}k'
    e[e.index('-bufsize') + 1] = f'{2 * mr}k'
    return e


BOXES = {   # name: (w, h) largest drawn box, design px, both window shapes (media-display-boxes.json)
    'dog-cage.mp4': (340, 340),
    'purple-backflip.mp4': (599, 636),
    'purple-duo-sporty.mp4': (1109, 624),
    'purple-glow.mp4': (524, 586),
    'purple-jump-rope.mp4': (520, 586),
    'purple-magic.mp4': (519, 586),
    'purple-peak.mp4': (627, 564),
    'purple-read.mp4': (182, 171),
    'purple-rubik.mp4': (442, 586),
    'purple-waving.mp4': (1051, 586),
}


def probe(f):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                          'stream=width,height,bit_rate', '-of', 'json', str(f)], capture_output=True, text=True).stdout
    s = json.loads(out)['streams'][0]
    return s['width'], s['height'], int(s.get('bit_rate') or 0)


def ssim(ref, out, w, h):
    r = subprocess.run(['ffmpeg', '-v', 'info', '-i', str(out), '-i', str(ref), '-lavfi',
                        f'[1:v]scale={w}:{h}:flags=lanczos[r];[0:v][r]ssim', '-f', 'null', '-'],
                       capture_output=True, text=True)
    m = re.search(r'All:([0-9.]+)', r.stderr)
    return float(m.group(1)) if m else float('nan')


def main(apply, only):
    rows, total_b, total_a = [], 0, 0
    for name, (bw, bh) in BOXES.items():
        if only and name not in only:
            continue
        f = VIDEO / name
        w, h, kbps = probe(f)
        scale = min(1.0, 2.0 * max(bw / w, bh / h))
        if scale < MIN_SHRINK:
            nw, nh = round(w * scale / 2) * 2, round(h * scale / 2) * 2
        else:
            nw, nh = w - w % 2, h - h % 2
        tmp = Path(tempfile.mkdtemp()) / name
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-vf', f'scale={nw}:{nh}:flags=lanczos', *enc_for(name), str(tmp)], check=True)
        before, after = f.stat().st_size, tmp.stat().st_size
        _, _, kbps_a = probe(tmp)
        q = ssim(f, tmp, nw, nh)
        if after >= before:
            verdict, after = 'kept (no gain)', before
        else:
            verdict = 'written'
            if apply:
                shutil.copyfile(tmp, f)
        shutil.rmtree(tmp.parent, ignore_errors=True)
        total_b += before; total_a += after
        frame = f'{w}x{h} kept' if (nw, nh) == (w - w % 2, h - h % 2) else f'{w}x{h} -> {nw}x{nh}'
        rows.append(f'| `{name}` | {bw}x{bh} | {before:,} | {after:,} | {frame} | {kbps // 1000} -> {kbps_a // 1000} | {q:.3f} | {verdict} |')
        print(f'{name:32} {before:>9,} -> {after:>9,}  {frame:22} {kbps // 1000:>5} -> {kbps_a // 1000:>4} kbps  SSIM {q:.3f}  {verdict}')
    if apply:
        hdr = '| clip | box | bytes before | bytes after | frame | kbps | SSIM | verdict |\n|---|---|---|---|---|---|---|---|\n'
        ROWS_OUT.write_text(hdr + '\n'.join(rows) + '\n', 'utf-8', newline='\n')
    print(f'\n{len(rows)} clips, {total_b:,} -> {total_a:,} bytes'
          f'{" (dry run — nothing written)" if not apply else "; rows -> " + ROWS_OUT.relative_to(ROOT).as_posix()}')


if __name__ == '__main__':
    args = sys.argv[1:]
    if '--apply' not in args and '--dry-run' not in args:
        sys.exit(__doc__)
    only = set(args[args.index('--only') + 1:]) if '--only' in args else set()
    only -= {'--apply', '--dry-run'}
    main('--apply' in args, only)
