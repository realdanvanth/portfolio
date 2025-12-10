import React, { useRef, useEffect, useState } from 'react';
import './GameOfLife.css';

const GameOfLife = () => {
    const canvasRef = useRef(null);
    const gridRef = useRef(null);
    const [isMouseDown, setIsMouseDown] = useState(false);

    const resolution = 4;
    let cols;
    let rows;

    const buildGrid = (canvas) => {
        cols = Math.ceil(canvas.width / resolution);
        rows = Math.ceil(canvas.height / resolution);

        return new Array(cols).fill(null)
            .map(() => new Array(rows).fill(null)
                .map(() => Math.floor(Math.random() * 2)));
    };

    const draw = (ctx, grid) => {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

        for (let col = 0; col < cols; col++) {
            for (let row = 0; row < rows; row++) {
                const cell = grid[col][row];
                if (cell) {
                    ctx.fillStyle = '#555'; // Changed to white as requested
                    ctx.fillRect(col * resolution, row * resolution, resolution, resolution);
                }
            }
        }
    };

    const nextGen = (grid) => {
        const nextGrid = new Array(cols).fill(null)
            .map(() => new Array(rows).fill(0));

        for (let col = 0; col < cols; col++) {
            for (let row = 0; row < rows; row++) {
                const cell = grid[col][row];
                let numNeighbours = 0;
                for (let i = -1; i < 2; i++) {
                    for (let j = -1; j < 2; j++) {
                        if (i === 0 && j === 0) {
                            continue;
                        }
                        const x = col + i;
                        const y = row + j;

                        if (x >= 0 && y >= 0 && x < cols && y < rows) {
                            const currentNeighbour = grid[x][y];
                            numNeighbours += currentNeighbour;
                        }
                    }
                }

                if (cell === 1 && numNeighbours < 2) {
                    nextGrid[col][row] = 0;
                } else if (cell === 1 && numNeighbours > 3) {
                    nextGrid[col][row] = 0;
                } else if (cell === 0 && numNeighbours === 3) {
                    nextGrid[col][row] = 1;
                } else {
                    nextGrid[col][row] = cell;
                }
            }
        }
        return nextGrid;
    };

    const handleMouseDown = (event) => {
        setIsMouseDown(true);
        drawOnCanvas(event);
    };

    const handleMouseUp = () => {
        setIsMouseDown(false);
    };

    const handleMouseMove = (event) => {
        if (isMouseDown) {
            drawOnCanvas(event);
        }
    };

    const drawOnCanvas = (event) => {
        const canvas = canvasRef.current;
        if (!canvas || !gridRef.current) return;
        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const col = Math.floor(x / resolution);
        const row = Math.floor(y / resolution);

        if (col >= 0 && row >= 0 && col < cols && row < rows) {
            gridRef.current[col][row] = 1;
            ctx.fillStyle = '#555'; 
            ctx.fillRect(col * resolution, row * resolution, resolution, resolution);
        }
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        
        const setCanvasDimensions = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            gridRef.current = buildGrid(canvas);
        }

        setCanvasDimensions();

        let animationFrameId;

        const render = () => {
            gridRef.current = nextGen(gridRef.current);
            draw(ctx, gridRef.current);
            animationFrameId = requestAnimationFrame(render);
        };
        render();

        const handleResize = () => {
            setCanvasDimensions();
        };

        window.addEventListener('resize', handleResize);

        return () => {
              cancelAnimationFrame(animationFrameId);
              window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="game-of-life-canvas"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
        />
    );
};

export default GameOfLife;

