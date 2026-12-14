'use client';

import { useEffect, useRef } from 'react';

export default function HeroGameSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reqRef = useRef<number | null>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current as HTMLCanvasElement | null;
    if (!canvasEl) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    const scoreElement = document.getElementById('score');
    const highScoreElement = document.getElementById('highScore');
    const gameStatusElement = document.getElementById('gameStatus');

    let gameRunning = true;
    let score = 0;
    let highScore = parseInt(localStorage.getItem('dogGameHighScore') || '0');
    let gameSpeed = 2;

    const dog = {
      x: 80,
      y: 200,
      width: 60,
      height: 40,
      velocityY: 0,
      jumping: false,
      grounded: true,
    };

    type Ball = { x: number; y: number; radius: number; speed: number };
    type Log = { x: number; y: number; width: number; height: number; speed: number };

    let balls: Ball[] = [];
    let logs: Log[] = [];
    let ballSpawnTimer = 0;
    let logSpawnTimer = 0;
    const groundY = 240;

    // Show a starter doghouse for a short time
    let doghouseTimer = 300; // frames

    dog.y = groundY - dog.height;
    if (highScoreElement) highScoreElement.textContent = String(highScore);

    function drawDog() {
      if (!ctx) return;
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(dog.x, dog.y, dog.width, dog.height);
      ctx.fillRect(dog.x + dog.width - 20, dog.y - 15, 25, 25);
      ctx.fillStyle = '#654321';
      ctx.fillRect(dog.x + dog.width - 18, dog.y - 20, 8, 15);
      ctx.fillRect(dog.x + dog.width - 5, dog.y - 20, 8, 15);
      ctx.fillStyle = '#000';
      ctx.fillRect(dog.x + dog.width - 8, dog.y - 8, 3, 3);
      ctx.fillRect(dog.x + dog.width + 2, dog.y - 5, 2, 2);
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(dog.x + 10, dog.y + dog.height, 8, 15);
      ctx.fillRect(dog.x + 25, dog.y + dog.height, 8, 15);
      ctx.fillRect(dog.x + 40, dog.y + dog.height, 8, 15);
      ctx.fillRect(dog.x + 55, dog.y + dog.height, 8, 15);
      ctx.fillStyle = '#654321';
      ctx.fillRect(dog.x - 15, dog.y + 10, 20, 8);
    }

    function drawBall(ball: Ball) {
      if (!ctx) return;
      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFB6C1';
      ctx.beginPath();
      ctx.arc(ball.x - 3, ball.y - 3, ball.radius * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawLog(log: Log) {
      if (!ctx) return;
      // Log base
      ctx.fillStyle = '#8B5A2B';
      ctx.fillRect(log.x, log.y, log.width, log.height);
      // Bark texture lines
      ctx.fillStyle = '#6B4423';
      for (let i = 0; i < log.width; i += 8) {
        ctx.fillRect(log.x + i, log.y + 4, 2, log.height - 8);
      }
      // Rounded ends
      ctx.fillStyle = '#A0522D';
      ctx.beginPath();
      ctx.arc(log.x, log.y + log.height / 2, log.height / 2, Math.PI / 2, Math.PI * 1.5);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(log.x + log.width, log.y + log.height / 2, log.height / 2, -Math.PI / 2, Math.PI / 2);
      ctx.fill();
    }

    function drawDoghouse() {
      if (!ctx || doghouseTimer <= 0) return;
      const x = 20;
      const y = groundY - 70;
      const w = 80;
      const h = 60;
      // House body
      ctx.fillStyle = '#D2691E';
      ctx.fillRect(x, y, w, h);
      // Roof
      ctx.fillStyle = '#8B0000';
      ctx.beginPath();
      ctx.moveTo(x - 10, y);
      ctx.lineTo(x + w / 2, y - 30);
      ctx.lineTo(x + w + 10, y);
      ctx.closePath();
      ctx.fill();
      // Door
      ctx.fillStyle = '#3B2F2F';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h, 16, Math.PI, 0);
      ctx.fill();
      // Name plaque
      ctx.fillStyle = '#FFF8DC';
      ctx.fillRect(x + 10, y + 8, w - 20, 16);
      ctx.fillStyle = '#000';
      ctx.font = 'bold 12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Fernando', x + w / 2, y + 20);
    }

    function drawGround() {
      if (!ctx || !canvasEl) return;
      ctx.fillStyle = '#228B22';
      ctx.fillRect(0, groundY, canvasEl.width, canvasEl.height - groundY);
      ctx.fillStyle = '#32CD32';
      for (let i = 0; canvasEl && i < canvasEl.width; i += 20) {
        ctx.fillRect(i, groundY, 2, 10);
        ctx.fillRect(i + 7, groundY, 2, 8);
        ctx.fillRect(i + 14, groundY, 2, 12);
      }
    }

    function resetGame() {
      score = 0;
      gameSpeed = 2;
      dog.velocityY = 0;
      dog.jumping = false;
      dog.grounded = true;
      balls = [];
      logs = [];
      ballSpawnTimer = 0;
      logSpawnTimer = 0;
      doghouseTimer = 300;
      if (scoreElement) scoreElement.textContent = '0';
      if (gameStatusElement) gameStatusElement.textContent = '';
      gameRunning = true;
      reqRef.current = requestAnimationFrame(loop);
    }

    function updateDog() {
      if (dog.jumping) {
        dog.velocityY += 0.8;
        dog.y += dog.velocityY;
        if (dog.y >= groundY - dog.height) {
          dog.y = groundY - dog.height;
          dog.jumping = false;
          dog.grounded = true;
          dog.velocityY = 0;
        }
      }
    }

    function jump() {
      if (dog.grounded && gameRunning) {
        dog.velocityY = -15;
        dog.jumping = true;
        dog.grounded = false;
      }
    }

    function spawnBall() {
      if (!canvasEl) return;
      balls.push({
        x: canvasEl.width,
        y: Math.random() * 100 + 120,
        radius: 12,
        speed: gameSpeed + Math.random() * 2,
      });
    }

    function spawnLog() {
      if (!canvasEl) return;
      const height = Math.random() * 15 + 20; // 20-35
      const width = Math.random() * 30 + 40; // 40-70
      logs.push({
        x: canvasEl.width,
        y: groundY - height,
        width,
        height,
        speed: gameSpeed + 1.2,
      });
    }

    function updateBalls() {
      for (let i = balls.length - 1; i >= 0; i--) {
        balls[i].x -= balls[i].speed;
        const distance = Math.hypot(
          balls[i].x - (dog.x + dog.width / 2),
          balls[i].y - (dog.y + dog.height / 2)
        );
        if (distance < balls[i].radius + 20) {
          balls.splice(i, 1);
          score++;
          if (scoreElement) scoreElement.textContent = String(score);
          if (score > highScore) {
            highScore = score;
            if (highScoreElement) highScoreElement.textContent = String(highScore);
            localStorage.setItem('dogGameHighScore', String(highScore));
          }
          if (score % 5 === 0) {
            gameSpeed += 0.5;
          }
          continue;
        }
        if (balls[i].x + balls[i].radius < 0) {
          balls.splice(i, 1);
        }
      }
    }

    function updateLogs() {
      for (let i = logs.length - 1; i >= 0; i--) {
        logs[i].x -= logs[i].speed;
        // Collision AABB
        const overlapX = dog.x < logs[i].x + logs[i].width && dog.x + dog.width > logs[i].x;
        const overlapY = dog.y < logs[i].y + logs[i].height && dog.y + dog.height > logs[i].y;
        if (overlapX && overlapY) {
          gameRunning = false;
          if (gameStatusElement) gameStatusElement.textContent = 'Game over. Press space or tap to play again.';
          return;
        }
        if (logs[i].x + logs[i].width < 0) {
          logs.splice(i, 1);
        }
      }
    }

    const loop = () => {
      if (!ctx || !canvasEl) return;
      ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
      drawGround();
      drawDoghouse();
      updateDog();
      if (gameRunning) {
        updateLogs();
        updateBalls();
        ballSpawnTimer++;
        logSpawnTimer++;
        if (ballSpawnTimer > Math.max(60, 120 - score * 2)) {
          spawnBall();
          ballSpawnTimer = 0;
        }
        if (logSpawnTimer > Math.max(80, 150 - score * 2)) {
          spawnLog();
          logSpawnTimer = 0;
        }
        drawDog();
        logs.forEach(drawLog);
        balls.forEach(drawBall);
        doghouseTimer = Math.max(0, doghouseTimer - 1);
        reqRef.current = requestAnimationFrame(loop);
      } else {
        // Draw current state even when stopped
        drawDog();
        logs.forEach(drawLog);
        balls.forEach(drawBall);
      }
    };

    function handleKeyDown(e: KeyboardEvent) {
      // Never take the space bar from a form field, link or button (it broke typing "White Plains" in search).
      const t = e.target as HTMLElement | null;
      if (t && (t.closest('input, textarea, select, button, a, summary, [contenteditable="true"]') || t.isContentEditable)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (!gameRunning) {
          resetGame();
        } else {
          jump();
        }
      }
    }

    function handleTouchStart(e: TouchEvent) {
      e.preventDefault();
      if (!gameRunning) {
        resetGame();
      } else {
        jump();
      }
    }

        document.addEventListener('keydown', handleKeyDown);
    canvasEl!.addEventListener('touchstart', handleTouchStart, { passive: false });
 
    function handleVisibility() {
      if (document.hidden) {
        gameRunning = false;
      } else {
        if (!gameRunning && (!gameStatusElement || gameStatusElement.textContent === '')) {
          gameRunning = true;
          reqRef.current = requestAnimationFrame(loop);
        }
      }
    }
    document.addEventListener('visibilitychange', handleVisibility);

    if (gameStatusElement) gameStatusElement.innerHTML = '';
    reqRef.current = requestAnimationFrame(loop);

    return () => {
      if (reqRef.current) cancelAnimationFrame(reqRef.current);
      document.removeEventListener('keydown', handleKeyDown);
      canvasEl!.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Restyled in M2.5 as a playful card lower on the homepage. The game logic above is unchanged.
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-gradient-to-br from-sun-100 via-white to-pine-50 p-6 shadow-2 md:p-10">
      <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Take a break</p>
          <h2 id="game-heading" className="text-h2 mt-2">
            Jump to catch the ball, and avoid the logs
          </h2>
          <p className="mt-3 text-ink-700">
            Press the space bar or tap the field to jump. Catch balls for points. Hitting a log ends the game. A special
            shoutout to Fernando&apos;s Doghouse.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
            <span className="tabular inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-ink-900 shadow-1">
              Score <span id="score" className="text-pine-700">0</span>
            </span>
            <span className="tabular inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-ink-900 shadow-1">
              High score <span id="highScore" className="text-pine-700">0</span>
            </span>
          </div>
          <div id="gameStatus" aria-live="polite" className="mt-3 min-h-6 text-sm font-semibold text-pine-800"></div>
        </div>
        <div className="overflow-hidden rounded-lg bg-white p-3 shadow-3">
          <canvas
            ref={canvasRef}
            id="gameCanvas"
            width={520}
            height={260}
            aria-label="Ball catching game"
            className="mx-auto block h-auto w-full max-w-full"
          />
        </div>
      </div>
    </div>
  );
} 