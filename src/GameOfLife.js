import React, { useEffect, useRef, useState } from "react";

/**
 * GameOfLife.js
 * - No buttons / no cursor modification
 * - Cells store a brightness (0 = dead, >0 alive)
 * - Stars are drawn as subtle white points (rgba white with low alpha)
 */

const resolution = 4; // px per cell

// brightness range for newly alive cells (subtle so text remains readable)
const MIN_BRIGHT = 0.06;
const MAX_BRIGHT = 0.28;

const PALETTE = {
  bg: "#000000", // background — keep dark so "stars" show
  starColor: [255, 255, 255], // base star color (white)
};

const randBright = () => MIN_BRIGHT + Math.random() * (MAX_BRIGHT - MIN_BRIGHT);

const GameOfLife = () => {
  const canvasRef = useRef(null);
  const gridRef = useRef(null);
  const overlayGridRef = useRef(null); // for drawing
  const [isMouseDown, setIsMouseDown] = useState(false);
  const runningRef = useRef(true); // keep simulation running by default

  // build grid: store floats (0 = dead, >0 = brightness)
  const buildGrid = (canvas) => {
    const cols = Math.ceil(canvas.width / resolution);
    const rows = Math.ceil(canvas.height / resolution);
    const grid = Array.from({ length: cols }, () =>
      Array.from({ length: rows }, () => (Math.random() < 0.12 ? randBright() : 0))
    );
    gridRef.current = grid;
    return grid;
  };

  // draw grid: use rgba white with alpha = brightness, background painted from palette
  const draw = (ctx, grid, overlayGrid) => {
    if (!grid) return;
    const cols = grid.length;
    const rows = grid[0].length;
    const { bg, starColor } = PALETTE;

    // background
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // draw stars (alive cells)
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const b = grid[c][r];
        if (b && b > 0) {
          const alpha = Math.max(0, Math.min(1, b)); // clamp
          ctx.fillStyle = `rgba(${starColor[0]},${starColor[1]},${starColor[2]},${alpha})`;
          ctx.fillRect(c * resolution, r * resolution, resolution, resolution);
        }
      }
    }

    // draw overlay grid for drawing
    if (overlayGrid) {
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const b = overlayGrid[c][r];
          if (b && b > 0) {
            const alpha = Math.max(0, Math.min(1, b)); // clamp
            ctx.fillStyle = `rgba(${starColor[0]},${starColor[1]},${starColor[2]},${alpha})`;
            ctx.fillRect(c * resolution, r * resolution, resolution, resolution);
          }
        }
      }
    }
  };

  // Conway rules, but with brightness values:
  // treat any b>0 as alive; births get random brightness; survivors slightly twinkle
  const nextGen = (grid) => {
    const cols = grid.length;
    const rows = grid[0].length;
    const next = Array.from({ length: cols }, () => Array.from({ length: rows }, () => 0));

    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const b = grid[c][r];
        const alive = b > 0 ? 1 : 0;
        let neighbors = 0;

        for (let i = -1; i <= 1; i++) {
          for (let j = -1; j <= 1; j++) {
            if (i === 0 && j === 0) continue;
            const x = c + i;
            const y = r + j;
            if (x >= 0 && y >= 0 && x < cols && y < rows) {
              if (grid[x][y] > 0) neighbors++;
            }
          }
        }

        if (alive && (neighbors < 2 || neighbors > 3)) {
          // dies
          next[c][r] = 0;
        } else if (!alive && neighbors === 3) {
          // birth: give a random subtle brightness
          next[c][r] = randBright();
        } else if (alive) {
          // survives: keep brightness, but slightly fluctuate so stars twinkle
          // small random jitter while keeping within allowed range
          const jitter = (Math.random() - 0.5) * 0.04; // +/-0.02
          let newB = b + jitter;
          // also slowly decay to allow gentle flicker (but not vanish quickly)
          newB = Math.max(MIN_BRIGHT * 0.7, Math.min(MAX_BRIGHT * 1.1, newB));
          next[c][r] = newB;
        } else {
          // remains dead
          next[c][r] = 0;
        }
      }
    }
    return next;
  };

  // draw on the overlay grid
  const drawOnOverlay = (clientX, clientY) => {
    const canvas = canvasRef.current;
    const grid = overlayGridRef.current;
    if (!canvas || !grid) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const col = Math.floor(x / resolution);
    const row = Math.floor(y / resolution);

    if (grid[col] && grid[col][row] !== undefined) {
      grid[col][row] = randBright();
    }
  };

  // merge overlay grid into the main grid
  const mergeOverlay = () => {
    const mainGrid = gridRef.current;
    const overlayGrid = overlayGridRef.current;
    if (!mainGrid || !overlayGrid) return;

    const cols = mainGrid.length;
    const rows = mainGrid[0].length;

    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        if (overlayGrid[c][r] > 0) {
          mainGrid[c][r] = overlayGrid[c][r];
        }
      }
    }
    overlayGridRef.current = null; // clear overlay
  };

  // mouse handlers — keep default cursor (do not change)
  const handleMouseDown = (e) => {
    setIsMouseDown(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cols = Math.ceil(canvas.width / resolution);
    const rows = Math.ceil(canvas.height / resolution);
    overlayGridRef.current = Array.from({ length: cols }, () =>
      Array.from({ length: rows }, () => 0)
    );
    drawOnOverlay(e.clientX, e.clientY);
  };
  const handleMouseUp = () => {
    if (isMouseDown) {
      mergeOverlay();
      setIsMouseDown(false);
    }
  };
  const handleMouseMove = (e) => {
    if (!isMouseDown) return;
    drawOnOverlay(e.clientX, e.clientY);
  };

  // touch handlers for mobile drawing
  const handleTouchStart = (e) => {
    const t = e.touches && e.touches[0];
    if (t) {
      setIsMouseDown(true);
      const canvas = canvasRef.current;
      if (!canvas) return;
      const cols = Math.ceil(canvas.width / resolution);
      const rows = Math.ceil(canvas.height / resolution);
      overlayGridRef.current = Array.from({ length: cols }, () =>
        Array.from({ length: rows }, () => 0)
      );
      drawOnOverlay(t.clientX, t.clientY);
    }
  };
  const handleTouchMove = (e) => {
    if (!isMouseDown) return;
    const t = e.touches && e.touches[0];
    if (t) drawOnOverlay(t.clientX, t.clientY);
  };
  const handleTouchEnd = () => {
    if (isMouseDown) {
      mergeOverlay();
      setIsMouseDown(false);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const setSize = () => {
      // set internal pixel dimensions to match viewport
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      buildGrid(canvas);
      draw(ctx, gridRef.current, overlayGridRef.current);
    };

    setSize();

    let rafId;
    const loop = () => {
      if (runningRef.current && gridRef.current) {
        gridRef.current = nextGen(gridRef.current);
      }
      draw(ctx, gridRef.current, overlayGridRef.current);
      rafId = requestAnimationFrame(loop);
    };
    loop();

    const onWindowUp = () => {
      if (isMouseDown) {
        mergeOverlay();
        setIsMouseDown(false);
      }
    };
    window.addEventListener("mouseup", onWindowUp);
    window.addEventListener("resize", setSize);
    window.addEventListener("touchend", onWindowUp);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mouseup", onWindowUp);
      window.removeEventListener("resize", setSize);
      window.removeEventListener("touchend", onWindowUp);
    };
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      // intentionally minimal inline styles — do not touch cursor
      style={{ display: "block", width: "100vw", height: "100vh" }}
    />
  );
};

export default GameOfLife;

