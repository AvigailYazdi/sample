"use client";

import { useState, useEffect, useCallback } from "react";

// --- Configuration ---
const BOARD_SIZE = 20;
const TICK_RATE_START = 200;
const TICK_RATE_SPEED_UP = 5;
const TICK_RATE_MIN = 70;

// --- Game Logic Types ---
type Position = { x: number; y: number };
type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

// --- Helper Functions ---
const getRandomPosition = (snake: Position[]): Position => {
  let newPosition: Position;
  do {
    newPosition = {
      x: Math.floor(Math.random() * BOARD_SIZE),
      y: Math.floor(Math.random() * BOARD_SIZE),
    };
  } while (
    snake.some(
      (segment) => segment.x === newPosition.x && segment.y === newPosition.y
    )
  );
  return newPosition;
};

// --- Main Game Component ---
export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>([
    { x: 10, y: 10 },
    { x: 10, y: 11 },
  ]);
  const [food, setFood] = useState<Position>(() => getRandomPosition(snake));
  const [direction, setDirection] = useState<Direction>("UP");
  const [isStarted, setIsStarted] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [tickRate, setTickRate] = useState(TICK_RATE_START);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isStarted) return;
      switch (e.key) {
        case "ArrowUp":
          if (direction !== "DOWN") setDirection("UP");
          break;
        case "ArrowDown":
          if (direction !== "UP") setDirection("DOWN");
          break;
        case "ArrowLeft":
          if (direction !== "RIGHT") setDirection("LEFT");
          break;
        case "ArrowRight":
          if (direction !== "LEFT") setDirection("RIGHT");
          break;
      }
    },
    [direction, isStarted]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  const resetGame = () => {
    const startSnake = [
      { x: 10, y: 10 },
      { x: 10, y: 11 },
    ];
    setSnake(startSnake);
    setFood(getRandomPosition(startSnake));
    setDirection("UP");
    setIsGameOver(false);
    setScore(0);
    setTickRate(TICK_RATE_START);
    setIsStarted(true);
  };

  const gameLoop = useCallback(() => {
    if (!isStarted || isGameOver) return;

    const newSnake = [...snake];
    const head = { ...newSnake[0] };

    switch (direction) {
      case "UP":
        head.y -= 1;
        break;
      case "DOWN":
        head.y += 1;
        break;
      case "LEFT":
        head.x -= 1;
        break;
      case "RIGHT":
        head.x += 1;
        break;
    }

    // Wall collision
    if (
      head.x < 0 ||
      head.x >= BOARD_SIZE ||
      head.y < 0 ||
      head.y >= BOARD_SIZE
    ) {
      setIsGameOver(true);
      return;
    }

    // Self collision
    if (
      newSnake.some(
        (segment) => segment.x === head.x && segment.y === head.y
      )
    ) {
      setIsGameOver(true);
      return;
    }

    newSnake.unshift(head);

    // Food collision
    if (head.x === food.x && head.y === food.y) {
      setScore((s) => s + 1);
      setFood(getRandomPosition(newSnake));
      setTickRate((t) => Math.max(TICK_RATE_MIN, t - TICK_RATE_SPEED_UP));
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, direction, food, isStarted, isGameOver]);

  useEffect(() => {
    const timer = setInterval(gameLoop, tickRate);
    return () => clearInterval(timer);
  }, [gameLoop, tickRate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white font-mono">
      <h1 className="mb-4 text-4xl font-bold tracking-wider">SNAKE</h1>
      <div className="relative rounded-lg bg-gray-800 p-4 shadow-2xl">
        <div
          className="grid gap-px bg-gray-700"
          style={{
            gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
            width: `${BOARD_SIZE * 20}px`,
            height: `${BOARD_SIZE * 20}px`,
          }}
        >
          {[...Array(BOARD_SIZE * BOARD_SIZE)].map((_, i) => {
            const x = i % BOARD_SIZE;
            const y = Math.floor(i / BOARD_SIZE);
            const isSnake = snake.some(
              (segment) => segment.x === x && segment.y === y
            );
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`h-5 w-5 ${
                  isSnakeHead
                    ? "bg-green-400"
                    : isSnake
                    ? "bg-green-600"
                    : isFood
                    ? "bg-red-500 rounded-full"
                    : "bg-gray-800"
                } transition-colors duration-75`}
              />
            );
          })}
        </div>

        {(isGameOver || !isStarted) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-70">
            {isGameOver && (
              <h2 className="text-5xl font-extrabold text-red-500">
                GAME OVER
              </h2>
            )}
            <button
              onClick={resetGame}
              className="mt-4 rounded-lg bg-green-500 px-6 py-3 text-2xl font-bold text-white shadow-lg transition hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75"
            >
              {isGameOver ? "RESTART" : "START GAME"}
            </button>
          </div>
        )}
      </div>
      <div className="mt-4 flex w-full max-w-sm justify-between text-2xl">
        <p>
          Score: <span className="font-bold text-green-400">{score}</span>
        </p>
        <p>
          Speed: <span className="font-bold text-green-400">{200 - tickRate + 5}</span>
        </p>
      </div>
      <div className="mt-4 text-center text-sm text-gray-400">
        <p>Use Arrow Keys to Move</p>
      </div>
    </div>
  );
}
