"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { useT } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import styles from "./SnakeGame.module.css";
import { isOn } from "./store";

const SIZE = 20;
const CELL = 24;
const BEST_KEY = "fdp-snake";

type Cell = [number, number];

const TURNS: Record<string, Cell> = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  KeyW: [0, -1],
  KeyS: [0, 1],
  KeyA: [-1, 0],
  KeyD: [1, 0],
};

type Game = { snake: Cell[]; way: Cell; next: Cell[]; food: Cell };

function same(a: Cell, b: Cell) {
  return a[0] === b[0] && a[1] === b[1];
}

function place(snake: Cell[]): Cell {
  for (;;) {
    const cell: Cell = [
      Math.floor(Math.random() * SIZE),
      Math.floor(Math.random() * SIZE),
    ];
    if (!snake.some((part) => same(part, cell))) return cell;
  }
}

function newGame(): Game {
  const snake: Cell[] = [
    [8, 10],
    [7, 10],
    [6, 10],
  ];
  return { snake, way: [1, 0], next: [], food: place(snake) };
}

function paint(canvas: HTMLCanvasElement, { snake, food }: Game) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const style = getComputedStyle(document.documentElement);
  context.fillStyle = "#151417";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#1c1b1f";
  for (let y = 0; y < SIZE; y++) {
    for (let x = y % 2; x < SIZE; x += 2) context.fillRect(x * CELL, y * CELL, CELL, CELL);
  }
  const block = ([x, y]: Cell, color: string) => {
    context.fillStyle = color;
    context.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
    context.fillStyle = "rgb(255 255 255 / .22)";
    context.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, 4);
  };
  block(food, style.getPropertyValue("--c2"));
  const color = style.getPropertyValue("--c1");
  snake.forEach((part) => block(part, color));
  const [x, y] = snake[0];
  context.fillStyle = "#111";
  context.fillRect(x * CELL + 6, y * CELL + 8, 4, 4);
  context.fillRect(x * CELL + 14, y * CELL + 8, 4, 4);
}

export function SnakeGame({ autoFocus }: { autoFocus?: boolean }) {
  const { snake: text } = useT("common");
  const board = useRef<HTMLCanvasElement>(null);
  const game = useRef<Game | null>(null);
  const swipe = useRef<Cell | null>(null);
  const [state, setState] = useState<"ready" | "playing" | "over">("ready");
  const [points, setPoints] = useState(0);
  const [best, setBest] = useState(0);

  const start = useCallback(() => {
    game.current = newGame();
    setPoints(0);
    setState("playing");
    board.current?.focus();
  }, []);

  const turn = useCallback((way: Cell) => {
    const current = game.current;
    if (!current || current.next.length > 2) return;
    const last = current.next.at(-1) ?? current.way;
    if (last[0] * way[0] + last[1] * way[1] === 0) current.next.push(way);
  }, []);

  useEffect(() => {
    game.current = newGame();
    if (board.current) paint(board.current, game.current);
    try {
      setBest(Number(window.localStorage.getItem(BEST_KEY)) || 0);
    } catch {}
  }, []);

  useEffect(() => {
    if (state !== "playing") return;
    let timer = 0;
    const step = () => {
      const current = game.current!;
      const eaten = current.snake.length - 3;
      current.way = current.next.shift() ?? current.way;
      const head: Cell = [
        current.snake[0][0] + current.way[0],
        current.snake[0][1] + current.way[1],
      ];
      const out = head.some((value) => value < 0 || value >= SIZE);
      const body = current.snake.slice(0, -1);
      if (out || body.some((part) => same(part, head))) {
        setState("over");
        setBest((record) => {
          const next = Math.max(record, eaten);
          try {
            window.localStorage.setItem(BEST_KEY, String(next));
          } catch {}
          return next;
        });
        return;
      }
      current.snake = [head, ...current.snake];
      if (same(head, current.food)) {
        current.food = place(current.snake);
        setPoints(eaten + 1);
      } else current.snake.pop();
      if (board.current) paint(board.current, current);
      const pace = Math.max(64, 128 - eaten * 2);
      timer = window.setTimeout(step, isOn("Speed") ? pace / 1.6 : pace);
    };
    timer = window.setTimeout(step, 180);
    return () => window.clearTimeout(timer);
  }, [state]);

  const move = (event: PointerEvent) => {
    if (!swipe.current) return;
    const [x, y] = [
      event.clientX - swipe.current[0],
      event.clientY - swipe.current[1],
    ];
    if (Math.max(Math.abs(x), Math.abs(y)) < 22) return;
    turn(Math.abs(x) > Math.abs(y) ? [Math.sign(x), 0] : [0, Math.sign(y)]);
    swipe.current = [event.clientX, event.clientY];
  };

  return (
    <div className={styles.game}>
      <p className={styles.score}>
        <strong aria-live="polite">{fill(text.score, { score: points })}</strong>
        <span>{fill(text.best, { score: Math.max(best, points) })}</span>
      </p>
      <div className={styles.frame}>
        <canvas
          ref={board}
          width={SIZE * CELL}
          height={SIZE * CELL}
          tabIndex={0}
          data-focus={autoFocus ? "" : undefined}
          role="application"
          aria-label={`${text.board}. ${text.help}`}
          onKeyDown={(event) => {
            const way = TURNS[event.code];
            if (way) {
              event.preventDefault();
              if (state === "playing") turn(way);
            }
            if ((event.key === " " || event.key === "Enter") && state !== "playing") {
              event.preventDefault();
              start();
            }
          }}
          onPointerDown={(event) => {
            swipe.current = [event.clientX, event.clientY];
          }}
          onPointerMove={move}
          onPointerUp={() => {
            swipe.current = null;
          }}
        />
        {state === "playing" ? null : (
          <button type="button" className={`btn ${styles.start}`} onClick={start}>
            {state === "over" ? text.again : text.start}
          </button>
        )}
      </div>
      <p className={styles.help}>{text.help}</p>
    </div>
  );
}
