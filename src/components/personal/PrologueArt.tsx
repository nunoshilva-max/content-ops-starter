// The four prologue engravings (public/assets/hand/frame-*.avif|webp). Black hatching on white
// with one red detail; the white disappears into the paper through mix-blend-mode: multiply.
// The first frame is on screen at load, so only that one is fetched eagerly.

const FRAMES = ['frame-1996', 'frame-1998', 'frame-screens', 'frame-drop'];

function engraving(name: string, eager: boolean) {
    return function Engraving({ label }: { label: string }) {
        const base = `/assets/hand/${name}`;
        const sizes = name === 'frame-screens' ? '(min-width: 720px) 760px, 100vw' : name === 'frame-drop' ? '360px' : '(min-width: 720px) 50vw, 100vw';
        return (
            <picture>
                <source type="image/avif" srcSet={`${base}-720.avif 720w, ${base}-1200.avif 1200w`} sizes={sizes} />
                <img
                    className="engraving"
                    src={`${base}-720.webp`}
                    srcSet={`${base}-720.webp 720w, ${base}-1200.webp 1200w`}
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
