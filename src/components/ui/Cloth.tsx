import { useEffect, useRef } from "react";

const INDIGO = "#222a72";
const DEEP = "#141a4a";
const WHITE = "#f4f5fb";
const MARIGOLD = "#f3a821";
const MADDER = "#b22a3a";

/** One repeat of the check, as [colour, number of threads]. */
const SETT: [string, number][] = [
  [INDIGO, 22], [WHITE, 2], [INDIGO, 4], [WHITE, 2], [INDIGO, 22],
  [MADDER, 8], [DEEP, 3], [MARIGOLD, 4], [DEEP, 3], [MADDER, 8],
];
const THREADS = SETT.flatMap(([colour, count]) => Array<string>(count).fill(colour));
const THREAD_SIZE = 3;
const WEAVE_MS = 1100;

interface ClothProps {
  className?: string;
  /** Weave the cloth in once when it first appears. */
  animate?: boolean;
}

/** A decorative check, woven thread by thread as a 2/2 twill. */
const Cloth = ({ className = "", animate = false }: ClothProps) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frame = 0;
    let columns = 0;
    let rows = 0;

    const drawColumns = (from: number, to: number) => {
      for (let x = from; x < to; x++) {
        for (let y = 0; y < rows; y++) {
          const warpOnTop = (x + y) % 4 < 2;
          context.fillStyle = THREADS[(warpOnTop ? x : y + 8) % THREADS.length];
          context.fillRect(x, y, 1, 1);
        }
      }
    };

    // One canvas pixel per thread; CSS scales it up with crisp edges.
    const resize = () => {
      const nextColumns = Math.ceil(canvas.clientWidth / THREAD_SIZE);
      const nextRows = Math.ceil(canvas.clientHeight / THREAD_SIZE);
      if (nextColumns === columns && nextRows === rows) return false;
      columns = canvas.width = nextColumns;
      rows = canvas.height = nextRows;
      return true;
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resize();

    if (animate && !reduced) {
      let start: number | undefined;
      let drawn = 0;
      const step = (now: number) => {
        start ??= now;
        const progress = Math.min((now - start) / WEAVE_MS, 1);
        const target = Math.ceil(columns * (1 - (1 - progress) ** 3));
        drawColumns(drawn, target);
        drawn = target;
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    } else {
      drawColumns(0, columns);
    }

    const onResize = () => {
      if (!resize()) return;
      cancelAnimationFrame(frame);
      drawColumns(0, columns);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, [animate]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`block w-full bg-primary ${className}`}
      style={{ imageRendering: "pixelated" }}
    />
  );
};

export default Cloth;
