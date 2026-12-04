# Makes the paper texture in public/assets/paper: python3 scripts/paper.py 1024 paper,
# then paper-q72.webp -> tooth.webp and paper-formation.webp -> formation.webp.
# Tileable (all filtering is done with the FFT), shown at half size for sharp screens.
import numpy as np, sys
from PIL import Image, ImageDraw, ImageFilter
rng = np.random.default_rng(7)
N = int(sys.argv[1]) if len(sys.argv) > 1 else 1024   # image px; shown at N/2 CSS px
out = sys.argv[2] if len(sys.argv) > 2 else 'paper'
fy = np.fft.fftfreq(N)[:, None]; fx = np.fft.fftfreq(N)[None, :]
f = np.sqrt(fx**2 + fy**2)

def band(center, width, seed):
    w = np.random.default_rng(seed).standard_normal((N, N))
    F = np.fft.fft2(w) * np.exp(-((np.log(f + 1e-9) - np.log(center)) ** 2) / (2 * width**2))
    r = np.real(np.fft.ifft2(F)); return r / r.std()

def blur(a, s):
    F = np.fft.fft2(a) * np.exp(-2 * (np.pi * s * f) ** 2); return np.real(np.fft.ifft2(F))

# Cold-press tooth: rounded bumps (~5 CSS px) on gentle swells, plus fine grain.
def bumps(count, sigma, seed):
    r = np.random.default_rng(seed); imp = np.zeros((N, N))
    ys, xs = r.integers(0, N, count), r.integers(0, N, count)
    np.add.at(imp, (ys, xs), r.uniform(0.4, 1.0, count))
    b = blur(imp, sigma); return b / b.std()
# Felt marks: sparse rounded bumps of a few sizes, flattened on top as the press does.
tooth = bumps(int(N*N/60), 2.6, 1) + 0.8 * bumps(int(N*N/220), 5.0, 4) + 0.5 * bumps(int(N*N/900), 9.0, 5)
tooth = np.tanh(0.8 * tooth / tooth.std())
swell = band(1 / 60, 0.6, 2)
grain = band(1 / 2.5, 0.6, 3)
h = 1.0 * tooth + 0.35 * swell + 0.04 * grain

# Fibres: short wavy lines pressed into the sheet, a few lighter, wrapped across the edges.
fib = Image.new('F', (N * 3, N * 3), 0); d = ImageDraw.Draw(fib)
for i in range(int(N * N / 6000)):
    x, y = rng.uniform(0, N, 2); a = rng.uniform(0, np.pi * 2); L = rng.uniform(14, 60)
    curl = rng.normal(0, 0.06); pts = []
    for t in range(int(L / 2)):
        a += curl + rng.normal(0, 0.05); x += 2 * np.cos(a); y += 2 * np.sin(a); pts.append((x, y))
    v = rng.choice([1.0, -0.7], p=[0.75, 0.25]) * rng.uniform(0.4, 1)
    for ox in (0, N, 2 * N):
        for oy in (0, N, 2 * N):
            d.line([(px + ox, py + oy) for px, py in pts], fill=v, width=1)
fib = np.asarray(fib, dtype=np.float32)
fib = sum(fib[oy:oy + N, ox:ox + N] for ox in (0, N, 2 * N) for oy in (0, N, 2 * N))
fib = np.clip(fib, -1, 1)
h = h + 0.9 * blur(fib, 0.7)

# Light from the top left, low across the sheet so the tooth casts.
gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / 2
k = 1.45; nx, ny, nz = -gx * k, -gy * k, np.ones_like(h)
n = np.sqrt(nx**2 + ny**2 + nz**2); L = np.array([-0.55, -0.6, 0.58]); L /= np.linalg.norm(L)
shade = (nx * L[0] + ny * L[1] + nz * L[2]) / n
shade = (shade - shade.mean())
lum = 1 + 0.17 * shade - 0.008 * blur(h, 1.2) - 0.05 * np.clip(blur(fib, 0.6), 0, 1) + 0.03 * np.clip(-blur(fib, 0.6), 0, 1)
# Flecks: tiny dark inclusions from the pulp, rare.
for i in range(int(N * N / 60000)):
    cy, cx = rng.integers(0, N, 2); rr = rng.uniform(0.6, 1.6)
    yy, xx = np.ogrid[-4:5, -4:5]; spot = np.exp(-(xx**2 + yy**2) / (2 * rr**2)) * rng.uniform(0.08, 0.22)
    lum[np.ix_((cy + np.arange(-4, 5)) % N, (cx + np.arange(-4, 5)) % N)] -= spot
paper = np.array([243, 238, 228], dtype=np.float32)
rgb = np.clip(paper[None, None, :] * lum[..., None], 0, 255).astype(np.uint8)
Image.fromarray(rgb).save(out + '.png')
for q in (60, 72, 80):
    Image.fromarray(rgb).save(f'{out}-q{q}.webp', quality=q, method=6)
# Formation: the pulp's cloudiness, large and soft, multiplied over the tooth.
M = 256; fy2 = np.fft.fftfreq(M)[:, None]; fx2 = np.fft.fftfreq(M)[None, :]; f2 = np.sqrt(fx2**2 + fy2**2)
w = np.random.default_rng(11).standard_normal((M, M))
cl = np.real(np.fft.ifft2(np.fft.fft2(w) * np.exp(-((np.log(f2 + 1e-9) - np.log(1 / 18)) ** 2) / (2 * 0.6**2))))
cl = (cl - cl.min()) / (cl.max() - cl.min())
m = (255 * (1 - 0.06 * cl)).astype(np.uint8)
Image.fromarray(m, 'L').convert('RGB').save(out + '-formation.webp', quality=70, method=6)
