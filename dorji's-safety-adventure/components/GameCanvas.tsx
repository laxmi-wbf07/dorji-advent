
import React, { useEffect, useRef, useCallback } from 'react';
import { Player, Platform, NPC, Vector2 } from '../types';
import { GRAVITY, JUMP_FORCE, MOVE_SPEED, FRICTION, SCENARIOS } from '../constants';

interface GameCanvasProps {
  gameState: string;
  onScenarioTrigger: (npc: NPC) => void;
  activeNpcId: string | null;
  integrity: number;
  setIntegrity: React.Dispatch<React.SetStateAction<number>>;
}

const GameCanvas: React.FC<GameCanvasProps> = ({ 
  gameState, 
  onScenarioTrigger, 
  activeNpcId,
  integrity,
  setIntegrity
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>();
  
  const keys = useRef<{ [key: string]: boolean }>({});
  const touchInput = useRef<{ left: boolean; right: boolean; jump: boolean }>({
    left: false,
    right: false,
    jump: false
  });

  const world = useRef<{
    player: Player;
    platforms: Platform[];
    npcs: (NPC & { icon: string })[];
    camera: Vector2;
    backgroundObjects: { x: number; y: number; size: number; color: string; speed: number }[];
  }>({
    player: {
      pos: { x: 200, y: 100 },
      vel: { x: 0, y: 0 },
      width: 50,
      height: 50,
      color: '#0ea5e9',
      isJumping: false,
      integrity: 100
    },
    platforms: [
      { pos: { x: 0, y: 550 }, width: 800, height: 500, color: '#065f46' },
      { pos: { x: 900, y: 450 }, width: 500, height: 500, color: '#065f46' },
      { pos: { x: 1500, y: 550 }, width: 700, height: 500, color: '#065f46' },
      { pos: { x: 2350, y: 400 }, width: 600, height: 500, color: '#065f46' },
      { pos: { x: 3100, y: 500 }, width: 1200, height: 500, color: '#065f46' },
    ],
    npcs: SCENARIOS.map((s, i) => ({
      id: s.id,
      name: s.npcName,
      scenarioId: s.id,
      icon: s.icon,
      pos: { x: 600 + i * 750, y: 0 }, 
      width: 60,
      height: 90,
      color: s.npcColor,
      interacted: false
    })),
    camera: { x: 0, y: 0 },
    backgroundObjects: Array.from({ length: 15 }, () => ({
      x: Math.random() * 5000,
      y: 50 + Math.random() * 300,
      size: 40 + Math.random() * 80,
      color: 'rgba(255, 255, 255, 0.3)',
      speed: 0.1 + Math.random() * 0.2
    }))
  });

  useEffect(() => {
    const { npcs, platforms } = world.current;
    npcs.forEach(npc => {
      const plat = platforms.find(p => npc.pos.x >= p.pos.x && npc.pos.x <= p.pos.x + p.width);
      if (plat) {
        npc.pos.y = plat.pos.y - npc.height;
      }
    });
  }, []);

  useEffect(() => {
    if (activeNpcId) {
      const npc = world.current.npcs.find(n => n.id === activeNpcId);
      if (npc) npc.interacted = true;
    }
  }, [activeNpcId]);

  const drawPalbeu = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = size * 0.12;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    
    const s = size * 0.4;
    ctx.beginPath();
    ctx.moveTo(-s, -s/2);
    ctx.lineTo(0, -s);
    ctx.lineTo(s, -s/2);
    ctx.lineTo(s, s/2);
    ctx.lineTo(0, s);
    ctx.lineTo(-s, s/2);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -s); ctx.lineTo(0, s);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s, 0); ctx.lineTo(s, 0);
    ctx.stroke();
    
    ctx.restore();
  };

  const drawNPC = (ctx: CanvasRenderingContext2D, npc: NPC & { icon: string }) => {
    const { x, y } = npc.pos;
    const w = npc.width;
    const h = npc.height;

    // Body Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(x + w/2, y + h, w/2.5, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.fillStyle = npc.color;
    ctx.beginPath();
    ctx.roundRect(x, y + 20, w, h - 20, [20, 20, 5, 5]);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.arc(x + w/2, y + 20, 25, 0, Math.PI * 2);
    ctx.fill();

    // Icon on Chest
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = '24px "Font Awesome 5 Free"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const iconCode = {
      'fa-chalkboard-teacher': '\uf51c',
      'fa-house-user': '\uf1ad',
      'fa-user-md': '\uf0f0',
      'fa-car': '\uf1b9',
      'fa-female': '\uf182'
    }[npc.icon] || '?';
    ctx.fillText(iconCode, x + w/2, y + h - 35);

    // Eyes
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(x + w/2 - 10, y + 15, 5, 0, Math.PI * 2);
    ctx.arc(x + w/2 + 10, y + 15, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(x + w/2 - 10, y + 15, 2, 0, Math.PI * 2);
    ctx.arc(x + w/2 + 10, y + 15, 2, 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 4;
    ctx.fillText(npc.name, x + w/2, y - 15);
    ctx.shadowBlur = 0;

    // Interaction Prompt
    if (!npc.interacted) {
      const pulse = Math.sin(Date.now() / 200) * 5;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(x + w/2 - 10, y - 50 + pulse);
      ctx.lineTo(x + w/2 + 10, y - 50 + pulse);
      ctx.lineTo(x + w/2, y - 30 + pulse);
      ctx.fill();
    }
  };

  const update = useCallback(() => {
    if (gameState !== 'playing') return;

    const { player, platforms, npcs, camera } = world.current;

    // Movement logic
    if (keys.current['ArrowLeft'] || touchInput.current.left) {
      player.vel.x = -MOVE_SPEED;
    } else if (keys.current['ArrowRight'] || touchInput.current.right) {
      player.vel.x = MOVE_SPEED;
    } else {
      player.vel.x *= FRICTION;
    }

    if ((keys.current['Space'] || keys.current['ArrowUp'] || touchInput.current.jump) && !player.isJumping) {
      player.vel.y = JUMP_FORCE;
      player.isJumping = true;
    }

    // Physics
    player.vel.y += GRAVITY;
    player.pos.x += player.vel.x;
    player.pos.y += player.vel.y;

    // Death / Fall handling
    if (player.pos.y > 1200) {
      player.pos = { x: 200, y: 100 };
      player.vel = { x: 0, y: 0 };
      setIntegrity(prev => Math.max(0, prev - 15));
    }

    // Bounds
    if (player.pos.x < 0) player.pos.x = 0;

    // Collisions
    player.isJumping = true;
    platforms.forEach(plat => {
      if (
        player.pos.x + player.width > plat.pos.x &&
        player.pos.x < plat.pos.x + plat.width &&
        player.pos.y + player.height > plat.pos.y &&
        player.pos.y + player.height < plat.pos.y + plat.height + player.vel.y
      ) {
        if (player.vel.y >= 0) {
          player.pos.y = plat.pos.y - player.height;
          player.vel.y = 0;
          player.isJumping = false;
        }
      }
    });

    // NPC Logic
    npcs.forEach(npc => {
      if (!npc.interacted) {
        const dx = (player.pos.x + player.width/2) - (npc.pos.x + npc.width/2);
        const dy = (player.pos.y + player.height/2) - (npc.pos.y + npc.height/2);
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 80) {
          onScenarioTrigger(npc);
        }
      }
    });

    // Camera
    const targetX = player.pos.x - window.innerWidth / 2 + player.width / 2;
    camera.x += (targetX - camera.x) * 0.1;

  }, [gameState, onScenarioTrigger, setIntegrity]);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { player, platforms, npcs, camera, backgroundObjects } = world.current;

    // Clear and draw background
    const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    skyGrad.addColorStop(0, '#0284c7');
    skyGrad.addColorStop(1, '#7dd3fc');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Parallax Clouds
    backgroundObjects.forEach(obj => {
      obj.x -= obj.speed;
      if (obj.x + obj.size < 0) obj.x = 5000;
      ctx.fillStyle = obj.color;
      ctx.beginPath();
      ctx.arc(obj.x - camera.x * 0.5, obj.y, obj.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.save();
    ctx.translate(-camera.x, -camera.y);

    // Platforms (Islands)
    platforms.forEach(p => {
      const grad = ctx.createLinearGradient(p.pos.x, p.pos.y, p.pos.x, p.pos.y + p.height);
      grad.addColorStop(0, '#10b981'); // Grass
      grad.addColorStop(0.1, '#059669'); // Deep grass
      grad.addColorStop(0.2, '#78350f'); // Dirt
      grad.addColorStop(1, '#451a03'); // Stone
      
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(p.pos.x, p.pos.y, p.width, p.height, 20);
      ctx.fill();
      
      // Grass detail
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2;
      for(let gx = p.pos.x + 10; gx < p.pos.x + p.width - 10; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, p.pos.y);
        ctx.lineTo(gx + 5, p.pos.y - 10);
        ctx.stroke();
      }
    });

    // NPCs
    npcs.forEach(npc => drawNPC(ctx, npc));

    // Player (Dorji)
    ctx.save();
    const squish = player.isJumping ? 0.8 : 1 + Math.sin(Date.now() / 150) * 0.08;
    ctx.translate(player.pos.x + player.width/2, player.pos.y + player.height);
    ctx.scale(1/squish, squish);
    
    // Slime body
    const pGrad = ctx.createRadialGradient(0, -player.height/2, 5, 0, -player.height/2, player.width/2);
    pGrad.addColorStop(0, '#7dd3fc');
    pGrad.addColorStop(1, '#0ea5e9');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(0, -player.height/2, player.width/2, 0, Math.PI * 2);
    ctx.fill();
    
    // Glossy shine
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.ellipse(-10, -35, 8, 4, -Math.PI/4, 0, Math.PI * 2);
    ctx.fill();

    // Palbeu Core
    drawPalbeu(ctx, 0, -player.height/2, player.width * 0.5);
    ctx.restore();

    ctx.restore();

    update();
    requestRef.current = requestAnimationFrame(render);
  }, [update]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => keys.current[e.code] = true;
    const handleKeyUp = (e: KeyboardEvent) => keys.current[e.code] = false;
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    requestRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [render]);

  useEffect(() => {
    (window as any).setTouchInput = (key: 'left' | 'right' | 'jump', active: boolean) => {
      touchInput.current[key] = active;
    };
  }, []);

  return <canvas ref={canvasRef} className="touch-none" />;
};

export default GameCanvas;
