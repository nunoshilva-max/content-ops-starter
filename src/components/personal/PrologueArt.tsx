// The four prologue engravings (public/assets/hand/frame-*.avif|webp). Black hatching on white
// with one red detail; the white disappears into the paper through mix-blend-mode: multiply.
// The first frame is on screen at load, so only that one is fetched eagerly.

const FRAMES = ['frame-1996', 'frame-1998', 'frame-screens', 'frame-drop'];

function engraving(name: string, eager: boolean) {
    return function Engraving({ label }: { label: string }) {
        const base = `/assets/hand/${name}`;
        // Frames fill the column on phones, half the page (at most 560px) from 720px up.
        const sizes =
            name === 'frame-screens' ? '(min-width: 800px) 760px, calc(100vw - 32px)' : name === 'frame-drop' ? '(min-width: 400px) 360px, calc(100vw - 32px)' : '(min-width: 720px) min(45vw, 560px), calc(100vw - 32px)';
        const set = (ext: string) => [480, 720, 960, 1200].map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');
        return (
            <picture>
                <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
                <img
                    className="engraving"
                    src={`${base}-720.webp`}
                    srcSet={set('webp')}
                    sizes={sizes}
                    width={1200}
                    height={900}
                    alt={label}
                    loading={eager ? 'eager' : 'lazy'}
                    decoding="async"
                    {...(eager ? { fetchPriority: 'high' as const } : {})}
                />
            </picture>
        );
    };
}

export const prologueArt = FRAMES.map((name, i) => engraving(name, i === 0));
