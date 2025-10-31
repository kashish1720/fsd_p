import React, { useMemo, useState } from 'react';

const initialBoard = Array(9).fill(null);
const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getWinner(board) {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line: [a, b, c] };
    }
  }
  return null;
}

export default function App() {
  const [board, setBoard] = useState(initialBoard);
  const [xIsNext, setXIsNext] = useState(true);

  const winner = useMemo(() => getWinner(board), [board]);
  const isDraw = useMemo(() => board.every(Boolean) && !winner, [board, winner]);

  function handleReset() {
    setBoard(initialBoard);
    setXIsNext(true);
  }

  function handleSquareClick(index) {
    if (board[index] || winner) return;
    const next = board.slice();
    next[index] = xIsNext ? 'X' : 'O';
    setBoard(next);
    setXIsNext(!xIsNext);
  }

  function getSquareStyle(idx) {
    const isWinning = winner?.line.includes(idx);
    return [
      'relative flex items-center justify-center select-none',
      // make the squares big and clearly visible across breakpoints
      'w-full h-20 sm:h-24 md:h-28 lg:h-32 rounded-xl',
      'bg-white/90 dark:bg-gray-800/90 backdrop-blur',
      'ring-1 ring-gray-200 dark:ring-gray-700',
      'shadow-sm hover:shadow-lg',
      'transition-transform transition-colors duration-200 ease-out',
      'hover:scale-[1.03] active:scale-[0.98]',
      isWinning ? 'ring-2 ring-emerald-500 animate-pop' : 'hover:ring-indigo-400',
      board[idx]
        ? 'cursor-not-allowed'
        : 'cursor-pointer hover:bg-indigo-50/60 dark:hover:bg-indigo-950/40',
    ].join(' ');
  }

  const statusText = winner
    ? `Winner: ${winner.player}!`
    : isDraw
    ? 'Draw game.'
    : `Turn: ${xIsNext ? 'X' : 'O'}`;

  const statusStyle = [
    'mt-6 text-center font-semibold tracking-wide animate-fadeIn',
    winner
      ? 'text-emerald-600 dark:text-emerald-400'
      : isDraw
      ? 'text-amber-600 dark:text-amber-400'
      : 'text-indigo-600 dark:text-indigo-400',
  ].join(' ');

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-indigo-100 via-white to-pink-100 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900">
      <div className="mx-auto w-full max-w-xl">
        <header className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-500">
            Responsive Tic-Tac-Toe Game
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Built with React + Tailwind CSS
          </p>
        </header>

        <main className="bg-white/70 dark:bg-gray-800/60 backdrop-blur rounded-2xl p-4 sm:p-6 ring-1 ring-gray-200 dark:ring-gray-700 shadow-2xl">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {board.map((value, idx) => (
              <button
                key={idx}
                aria-label={`square ${idx + 1}`}
                onClick={() => handleSquareClick(idx)}
                className={getSquareStyle(idx)}
              >
                <span
                  className="text-4xl sm:text-5xl md:text-6xl font-extrabold drop-shadow-sm transition-colors duration-200"
                >
                  {value === 'X' && (
                    <span className="text-indigo-600 dark:text-indigo-400">X</span>
                  )}
                  {value === 'O' && (
                    <span className="text-pink-500 dark:text-pink-400">O</span>
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className={statusStyle}>
            {winner ? (
              <span className="inline-flex items-center gap-2">
                <span className="animate-bounce">🥳</span>
                {statusText}
                <span className="animate-bounce">🎉</span>
              </span>
            ) : (
              statusText
            )}
          </div>

          <div className="mt-6 flex items-center justify-center">
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium
                         bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-500
                         hover:bg-indigo-500 hover:shadow-md hover:-translate-y-0.5
                         active:translate-y-0 active:shadow
                         focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-400
                         transition-all duration-200"
            >
              Reset Game
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}


