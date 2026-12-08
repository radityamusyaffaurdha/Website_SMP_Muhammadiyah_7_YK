#!/usr/bin/env python3
"""
Optimasi foto guru & karyawan secara BATCH.

Pemakaian (dari folder proyek):
    python3 tools/siapkan-foto-guru.py "/path/ke/folder foto asli"
    python3 tools/siapkan-foto-guru.py "<folder>" --terima-dugaan   # ikut memakai pasangan bertanda check
    python3 tools/siapkan-foto-guru.py "<folder>" --semua-saja      # hanya laporan, tidak menulis file (uji coba)

Aturan:
  - Folder sumber TIDAK pernah diubah/ditimpa. Simpan foto asli Anda di sana sebagai cadangan.
  - Nama file sumber dicocokkan ke nilai `photo` di js/data/staff.js ("bu_faikah.png" -> "bu-faikah").
    Foto yang namanya tidak ada di staff.js DILEWATI (tidak ada tebak-tebakan). Satu file = satu orang.
  - Foto TIDAK di-crop, wajah/pakaian/warna tidak diubah, latar asli dipertahankan.
    Jika file sumber transparan (hasil cutout), TRANSPARANSI DIPERTAHANKAN (tidak dikomposit ke abu-abu,
    tidak dibuatkan latar baru). Hanya ruang transparan kosong di tepi yang dipangkas agar orangnya lebih besar.
  - Hasil: WebP dua ukuran  ->  assets/images/guru/thumb/<nama>.webp  (kartu, maks 420x630)
                                assets/images/guru/<nama>.webp        (popup detail, maks 900x1350)
  - Memperbarui js/data/photo-manifest.js otomatis: kartu berfoto tampil lebih dulu, yang belum berfoto di akhir.
Butuh Pillow:  pip install pillow
"""
import re, sys, os, traceback
from pathlib import Path
try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit('Pillow belum terpasang. Jalankan: pip install pillow')

Image.MAX_IMAGE_PIXELS = None
root = Path(__file__).resolve().parent.parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]
src = Path(args[0]).expanduser() if args else root / 'foto-guru-asli'
if not args: src.mkdir(exist_ok=True)
accept = '--terima-dugaan' in sys.argv
dry = '--semua-saja' in sys.argv
if not src.is_dir():
    sys.exit(f'Folder tidak ditemukan: {src}')

text = (root / 'js/data/staff.js').read_text(encoding='utf-8')
recs = re.findall(r"name: '([^']+)'.*?photo: '([^']+)'(.*?)\}", text)
wanted = {p: (n, 'check: true' in rest) for n, p, rest in recs}
slug = lambda s: re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s.lower())).strip('-')

out = root / 'assets/images/guru'; thumb_dir = out / 'thumb'
SIZES = {'detail': ((900, 1350), 86, out), 'thumb': ((420, 630), 82, thumb_dir)}
if not dry:
    thumb_dir.mkdir(parents=True, exist_ok=True)

def prepare(f):
    im = ImageOps.exif_transpose(Image.open(f))
    if im.mode not in ('RGB', 'RGBA', 'LA', 'P'):
        im = im.convert('RGBA' if 'A' in im.mode else 'RGB')
    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        rgba = im.convert('RGBA')
        a = rgba.getchannel('A')
        if a.getextrema()[0] < 255:                       # ada piksel transparan -> pertahankan alpha
            box = a.point(lambda v: 255 if v > 8 else 0).getbbox()
            if box:
                pad = round(0.02 * rgba.width)
                l, t, r, b = box
                rgba = rgba.crop((max(0, l - pad), max(0, t - pad), min(rgba.width, r + pad), min(rgba.height, b)))
            return rgba, True
    return im.convert('RGB'), False

def save(im, key, kind):
    (box, q, folder) = SIZES[kind]
    w, h = im.size
    s = min(box[0] / w, box[1] / h, 1.0)                  # hanya mengecilkan, tidak pernah memperbesar
    if s < 1: im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
    tmp = folder / f'.{key}.tmp.webp'
    im.save(tmp, 'WEBP', quality=q, method=6, alpha_quality=100)
    if tmp.stat().st_size == 0: raise IOError('hasil kosong')
    os.replace(tmp, folder / f'{key}.webp')      # file lama baru diganti setelah file baru utuh

done, skipped, unknown, alpha_files, small, before, after, errors = [], [], [], [], [], 0, 0, []
for f in sorted(src.iterdir()):
    if f.suffix.lower() not in {'.png', '.jpg', '.jpeg', '.webp'}: continue
    key = slug(f.stem)
    if key not in wanted: unknown.append(f.name); continue
    name, unsure = wanted[key]
    if unsure and not accept: skipped.append((f.name, name)); continue
    try:
        im, has_alpha = prepare(f)
        if has_alpha: alpha_files.append(f.name)
        if min(im.size) < 500: small.append((f.name, f'{im.size[0]}x{im.size[1]}'))
        before += f.stat().st_size
        if not dry:
            save(im, key, 'detail'); save(im, key, 'thumb')
            after += (out / f'{key}.webp').stat().st_size + (thumb_dir / f'{key}.webp').stat().st_size
        done.append(key)
    except Exception as e:
        errors.append((f.name, f'{type(e).__name__}: {e}'))
        print(f'  GAGAL: {f.name} -> {e}')

have = sorted(k for k in wanted if (out / f'{k}.webp').exists() and (out / f'{k}.webp').stat().st_size > 0 and (thumb_dir / f'{k}.webp').exists() and (thumb_dir / f'{k}.webp').stat().st_size > 0)
if not dry:
    (root / 'js/data/photo-manifest.js').write_text(
        '/* DIBUAT OTOMATIS oleh tools/siapkan-foto-guru.py - jangan diedit manual.\n'
        '   Daftar foto yang tersedia; dipakai untuk menaruh kartu berfoto lebih dulu. */\n'
        'window.STAFF_PHOTOS = ' + repr(have).replace("'", '"') + ';\n', encoding='utf-8')

mb = lambda n: f'{n / 1048576:.2f} MB'
print(f'{"Uji coba" if dry else "Selesai"}: {len(done)} foto diproses (tanpa crop, rasio asli dipertahankan)')
if not dry and done: print(f'Ukuran sumber {mb(before)}  ->  hasil (detail+thumb) {mb(after)}  ({after / before * 100:.1f}% dari asli)')
if alpha_files:
    print('\nINFO - file ini transparan (cutout). Transparansi DIPERTAHANKAN, latar tidak dibuatkan/diganti:')
    for fn in alpha_files: print('  ', fn)
if small:
    print('\nPERHATIAN - resolusi kecil (sisi terpendek < 500 px), tidak diperbesar agar tidak pecah:')
    for fn, d in small: print(f'   {fn}  {d}')
if errors:
    print('\nGAGAL diproses (foto lain tetap aman):')
    for fn, e in errors: print('  ', fn, '->', e)
if skipped:
    print('\nDilewati (pasangan masih dugaan; pakai --terima-dugaan setelah dikonfirmasi):')
    for fn, n in skipped: print(f'  {fn}  ->  {n}')
if unknown:
    print('\nTidak cocok dengan siapa pun (ganti nama file sesuai nilai photo di staff.js):')
    for fn in unknown: print('  ', fn)
missing = [n for k, (n, _) in wanted.items() if k not in have]
print(f'\nBelum punya foto ({len(missing)}): tampil placeholder biru di urutan paling akhir')
for n in missing: print('  ', n)
