import { useEffect, useState } from 'react';

/**
 * Text on a canvas is drawn in whatever font is ready at that moment, and it is
 * not drawn again when a font the site serves arrives later (text in the page
 * itself is). This hook asks the browser for the font and returns true once it
 * can be used. Put the value in the dependencies of the effect that draws, so
 * that the canvas is drawn once more, in the right font.
 *
 * `font` is written as for `ctx.font`, e.g. '12px "IBM Plex Mono"'.
 */
export default function useCanvasFont(font) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined' || !document.fonts || !document.fonts.load) {
      return undefined;
    }
    let live = true;
    document.fonts.load(font).then(
      () => {
        if (live) {
          setReady(true);
        }
      },
      () => {},
    );
    return () => {
      live = false;
    };
  }, [font]);

  return ready;
}
