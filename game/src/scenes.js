// The five scenes of Brinewick: what each place looks like and what can be touched.
// One job: scene data and background painting. Actions live in state.js.

import { GROUND_Y, PALETTE, seededRandom } from './config.js';

function sky(ctx, top, mid, low, sunX, sunY) {
  const grad = ctx.createLinearGradient(0, 0, 0, 560);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, mid);
  grad.addColorStop(1, low);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, 560);
  const glow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 260);
  glow.addColorStop(0, 'rgba(255, 214, 130, 0.9)');
  glow.addColorStop(1, 'rgba(255, 214, 130, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 260, sunY - 260, 520, 520);
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 46, 0, Math.PI * 2);
  ctx.fill();
}

function clouds(ctx, rng, yBase) {
  ctx.fillStyle = 'rgba(244, 232, 200, 0.16)';
  for (let i = 0; i < 7; i += 1) {
    const x = rng() * 1280;
    const y = yBase + rng() * 120;
    const w = 120 + rng() * 180;
    ctx.beginPath();
    ctx.ellipse(x, y, w, 16 + rng() * 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function sea(ctx, rng, yTop, yBottom, t) {
  const grad = ctx.createLinearGradient(0, yTop, 0, yBottom);
  grad.addColorStop(0, PALETTE.seaLight);
  grad.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, yTop, 1280, yBottom - yTop);
  ctx.strokeStyle = 'rgba(255, 233, 176, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i += 1) {
    const y = yTop + 16 + i * ((yBottom - yTop) / 8);
    const phase = (t * 0.4 + i * 0.7) % 1;
    for (let seg = 0; seg < 4; seg += 1) {
      const x0 = seg * 320 + ((i * 67 + seg * 131) % 90);
      const len = 90 + ((i * 37 + seg * 53) % 90);
      ctx.globalAlpha = 0.2 + 0.25 * ((i + seg) % 3) / 2;
      ctx.beginPath();
      for (let x = x0; x <= x0 + len; x += 24) {
        const wave = Math.sin((x / 90) + i * 1.3 + phase * 6) * 3;
        if (x === x0) ctx.moveTo(x, y + wave);
        else ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

function brushDabs(ctx, rng, count, x0, y0, x1, y1, colors, sizeMin, sizeMax, alpha) {
  for (let i = 0; i < count; i += 1) {
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    ctx.globalAlpha = alpha * (0.5 + rng() * 0.5);
    const x = x0 + rng() * (x1 - x0);
    const y = y0 + rng() * (y1 - y0);
    const r = sizeMin + rng() * (sizeMax - sizeMin);
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.6, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function dockPlanks(ctx, rng) {
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, GROUND_Y, 1280, 152);
  for (let i = 0; i < 12; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? PALETTE.woodLight : '#7a5430';
    ctx.fillRect(0, GROUND_Y + i * 13, 1280, 11);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(0, GROUND_Y + i * 13 + 11, 1280, 2);
  }
  brushDabs(ctx, rng, 60, 0, GROUND_Y, 1280, 800, ['#6b4a2e', '#9a744a', '#4a3220'], 6, 22, 0.5);
}

function lighthouseSilhouette(ctx, x, baseY, scale, lit) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#2e2a3a';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.lineTo(-22, -190);
  ctx.lineTo(22, -190);
  ctx.lineTo(34, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b23a';
  ctx.fillRect(-26, -150, 52, 26);
  ctx.fillStyle = '#2e2a3a';
  ctx.fillRect(-30, -196, 60, 12);
  ctx.beginPath();
  ctx.moveTo(-30, -196);
  ctx.lineTo(0, -222);
  ctx.lineTo(30, -196);
  ctx.closePath();
  ctx.fill();
  if (lit) {
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath();
    ctx.arc(0, -178, 10, 0, Math.PI * 2);
    ctx.fill();
    const beam = ctx.createLinearGradient(30, -178, 320, -178);
    beam.addColorStop(0, 'rgba(255, 233, 176, 0.55)');
    beam.addColorStop(1, 'rgba(255, 233, 176, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(28, -190);
    ctx.lineTo(320, -214);
    ctx.lineTo(320, -142);
    ctx.lineTo(28, -166);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawTam(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = PALETTE.tamCoat;
  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.quadraticCurveTo(-30, -78, -14, -92);
  ctx.lineTo(14, -92);
  ctx.quadraticCurveTo(30, -78, 26, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d8c69a';
  ctx.beginPath();
  ctx.moveTo(-10, -92);
  ctx.quadraticCurveTo(0, -58, 10, -92);
  ctx.quadraticCurveTo(0, -84, -10, -92);
  ctx.fill();
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath();
  ctx.arc(0, -108, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4e8c8';
  ctx.beginPath();
  ctx.ellipse(0, -94, 12, 9, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#6b4a2e';
  ctx.beginPath();
  ctx.ellipse(0, -122, 30, 8, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-13, -146, 26, 26);
  ctx.fillStyle = '#3f5a52';
  ctx.fillRect(-26, -6, 10, 40);
  ctx.fillRect(16, -6, 10, 40);
  ctx.restore();
}

function drawMiri(ctx, x, y, scale, facing) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * facing, scale);
  ctx.fillStyle = PALETTE.miriCoat;
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.quadraticCurveTo(-24, -64, -10, -76);
  ctx.lineTo(10, -76);
  ctx.quadraticCurveTo(24, -64, 20, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.miriScarf;
  ctx.beginPath();
  ctx.moveTo(-12, -74);
  ctx.quadraticCurveTo(0, -84, 12, -74);
  ctx.lineTo(10, -62);
  ctx.quadraticCurveTo(0, -68, -10, -62);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.miriScarf;
  ctx.beginPath();
  ctx.moveTo(8, -70);
  ctx.quadraticCurveTo(26, -52, 20, -30);
  ctx.quadraticCurveTo(12, -44, 8, -58);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath();
  ctx.arc(0, -90, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.arc(0, -94, 15, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.moveTo(-14, -92);
  ctx.quadraticCurveTo(-22, -60, -12, -52);
  ctx.lineTo(-8, -80);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2e2a3a';
  ctx.fillRect(-14, -4, 8, 22);
  ctx.fillRect(6, -4, 8, 22);
  ctx.restore();
}

export const SCENES = {
  harbor: {
    id: 'harbor',
    name: 'Brinewick Harbor',
    walkMinX: 90,
    walkMaxX: 1190,
    paint(ctx, t, flags) {
      const rng = seededRandom(101);
      sky(ctx, PALETTE.duskSkyTop, PALETTE.duskSkyMid, PALETTE.duskSkyLow, 980, 300);
      clouds(ctx, rng, 60);
      sea(ctx, rng, 420, GROUND_Y, t);
      lighthouseSilhouette(ctx, 1150, 470, 1.1, flags.lampLit);
      ctx.fillStyle = '#22303e';
      ctx.beginPath();
      ctx.moveTo(0, 470);
      ctx.lineTo(180, 430);
      ctx.lineTo(360, 470);
      ctx.lineTo(0, 480);
      ctx.closePath();
      ctx.fill();
      dockPlanks(ctx, rng);
      ctx.fillStyle = PALETTE.woodDark;
      ctx.fillRect(120, 560, 150, 88);
      ctx.fillStyle = '#6b4a2e';
      ctx.fillRect(130, 570, 130, 10);
      ctx.fillRect(130, 596, 130, 10);
      ctx.fillRect(130, 622, 130, 10);
      ctx.fillStyle = '#8a6238';
      ctx.beginPath();
      ctx.arc(330, 620, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5a3d28';
      ctx.fillRect(318, 588, 24, 10);
      ctx.fillStyle = '#8a6238';
      ctx.beginPath();
      ctx.moveTo(700, 640);
      ctx.lineTo(760, 586);
      ctx.lineTo(900, 586);
      ctx.lineTo(960, 640);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#5a3d28';
      ctx.fillRect(712, 606, 236, 5);
      ctx.fillStyle = '#2e2a3a';
      ctx.fillRect(826, 500, 8, 90);
      ctx.fillStyle = '#f4e8c8';
      ctx.beginPath();
      ctx.moveTo(834, 506);
      ctx.lineTo(834, 580);
      ctx.lineTo(920, 580);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(217, 164, 65, 0.5)';
      ctx.beginPath();
      ctx.moveTo(834, 506);
      ctx.lineTo(834, 580);
      ctx.lineTo(880, 580);
      ctx.closePath();
      ctx.fill();
      drawTam(ctx, 640, GROUND_Y + 4, 1.35);
      ctx.strokeStyle = 'rgba(28, 26, 34, 0.7)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i += 1) {
        const gx = 420 + i * 90 + Math.sin(t * 0.5 + i) * 8;
        const gy = 150 + i * 36;
        ctx.beginPath();
        ctx.moveTo(gx - 14, gy);
        ctx.quadraticCurveTo(gx, gy - 10, gx + 14, gy);
        ctx.stroke();
      }
    },
    hotspots: [
      { id: 'tam', x: 596, y: 480, w: 96, h: 170, label: 'Old Tam', verb: 'Talk to', walkTo: 560, action: 'talkTam' },
      { id: 'crates', x: 110, y: 540, w: 170, h: 110, label: 'Crates', verb: 'Search', walkTo: 260, action: 'searchCrates' },
      { id: 'barrel', x: 300, y: 570, w: 70, h: 80, label: 'Oil barrel', verb: 'Fill can', walkTo: 360, action: 'useBarrel' },
      { id: 'boat', x: 700, y: 560, w: 260, h: 90, label: 'Tam’s boat', verb: 'Look at', walkTo: 800, action: 'examineBoat' },
      { id: 'gulls', x: 400, y: 120, w: 340, h: 90, label: 'Gulls', verb: 'Look at', walkTo: 560, action: 'examineGulls' },
      { id: 'lighthousePath', x: 1080, y: 300, w: 160, h: 350, label: 'Lighthouse', verb: 'Walk to', walkTo: 1120, action: 'goBase' },
    ],
  },
  base: {
    id: 'base',
    name: 'Lighthouse Base',
    walkMinX: 90,
    walkMaxX: 1190,
    paint(ctx, t, flags) {
      const rng = seededRandom(202);
      sky(ctx, PALETTE.duskSkyTop, PALETTE.duskSkyMid, PALETTE.duskSkyLow, 240, 260);
      clouds(ctx, rng, 50);
      ctx.fillStyle = '#3a3f4a';
      ctx.fillRect(0, 470, 1280, 180);
      brushDabs(ctx, rng, 40, 0, 470, 1280, 650, ['#2e2a3a', '#4a4a55'], 10, 30, 0.4);
      ctx.fillStyle = PALETTE.stoneLight;
      ctx.beginPath();
      ctx.moveTo(440, 650);
      ctx.lineTo(470, 120);
      ctx.lineTo(810, 120);
      ctx.lineTo(840, 650);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      for (let row = 0; row < 9; row += 1) {
        ctx.fillRect(448 + row * 2, 160 + row * 52, 384 - row * 4, 4);
      }
      ctx.fillStyle = '#2e2a3a';
      ctx.fillRect(600, 60, 80, 64);
      ctx.beginPath();
      ctx.moveTo(590, 60);
      ctx.lineTo(640, 28);
      ctx.lineTo(690, 60);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = flags.lampLit ? '#ffe9b0' : '#3a3f4a';
      ctx.fillRect(622, 78, 36, 30);
      ctx.fillStyle = '#2b2118';
      ctx.fillRect(590, 470, 100, 180);
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 4;
      ctx.strokeRect(596, 476, 88, 174);
      ctx.fillStyle = PALETTE.brass;
      ctx.beginPath();
      ctx.arc(672, 560, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.woodDark;
      ctx.fillRect(140, 420, 150, 110);
      ctx.fillStyle = PALETTE.paper;
      ctx.fillRect(160, 436, 110, 78);
      ctx.fillStyle = PALETTE.ink;
      ctx.fillRect(172, 452, 86, 4);
      ctx.fillRect(172, 466, 86, 4);
      ctx.fillRect(172, 480, 60, 4);
      ctx.fillStyle = PALETTE.woodDark;
      ctx.fillRect(980, 560, 120, 90);
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(1000, 540, 80, 24);
      ctx.fillStyle = '#7a5430';
      ctx.fillRect(990, 566, 100, 6);
      ctx.fillStyle = '#5a3d28';
      ctx.fillRect(0, GROUND_Y, 1280, 152);
      brushDabs(ctx, rng, 50, 0, GROUND_Y, 1280, 800, ['#4a3220', '#6b4a2e'], 8, 24, 0.5);
      ctx.fillStyle = '#3a2f28';
      ctx.fillRect(300, 556, 120, 92);
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 3;
      ctx.strokeRect(306, 562, 108, 80);
      ctx.fillStyle = '#5a3d28';
      ctx.fillRect(316, 570, 88, 10);
      ctx.fillRect(316, 590, 88, 10);
      ctx.fillRect(316, 610, 88, 10);
      ctx.strokeStyle = PALETTE.brass;
      ctx.beginPath();
      ctx.arc(360, 622, 9, 0, Math.PI * 2);
      ctx.stroke();
    },
    hotspots: [
      { id: 'door', x: 586, y: 460, w: 108, h: 190, label: 'Lighthouse door', verb: 'Open', walkTo: 640, action: 'useDoor' },
      { id: 'notice', x: 140, y: 410, w: 150, h: 130, label: 'Notice board', verb: 'Read', walkTo: 260, action: 'examineNotice' },
      { id: 'tackle', x: 980, y: 530, w: 120, h: 120, label: 'Tackle box', verb: 'Open', walkTo: 1010, action: 'openTackle' },
      { id: 'cellarDoor', x: 300, y: 556, w: 120, h: 92, label: 'Cellar door', verb: 'Climb down', walkTo: 360, action: 'goCellar' },
      { id: 'stairs', x: 820, y: 480, w: 90, h: 170, label: 'Stone steps', verb: 'Climb', walkTo: 860, action: 'goWorkshop' },
      { id: 'harborPath', x: 0, y: 480, w: 110, h: 170, label: 'Back to harbor', verb: 'Walk to', walkTo: 90, action: 'goHarbor' },
    ],
  },
  cellar: {
    id: 'cellar',
    name: 'The Cellar',
    walkMinX: 120,
    walkMaxX: 1160,
    paint(ctx, t, flags) {
      const rng = seededRandom(505);
      const grad = ctx.createLinearGradient(0, 0, 0, 650);
      grad.addColorStop(0, '#241f2e');
      grad.addColorStop(1, '#3a2f28');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1280, 650);
      ctx.fillStyle = '#1c1826';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 200);
      ctx.quadraticCurveTo(640, 320, 1280, 200);
      ctx.lineTo(1280, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      for (let i = 0; i < 5; i += 1) ctx.fillRect(140 + i * 220, 0, 6, 300);
      const moon = ctx.createRadialGradient(1080, 200, 6, 1080, 200, 130);
      moon.addColorStop(0, 'rgba(255, 233, 176, 0.85)');
      moon.addColorStop(1, 'rgba(255, 233, 176, 0)');
      ctx.fillStyle = moon;
      ctx.fillRect(950, 70, 260, 260);
      ctx.fillStyle = PALETTE.brassDark;
      ctx.beginPath();
      ctx.arc(1080, 200, 78, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d8e4f0';
      ctx.beginPath();
      ctx.arc(1080, 200, 64, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b8c8dc';
      ctx.beginPath();
      ctx.arc(1060, 185, 12, 0, Math.PI * 2);
      ctx.arc(1100, 215, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(43, 33, 24, 0.8)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(1080, 136);
      ctx.lineTo(1080, 264);
      ctx.moveTo(1016, 200);
      ctx.lineTo(1144, 200);
      ctx.stroke();
      const flicker = 0.75 + 0.25 * Math.sin(t * 2.2);
      const lampGlow = ctx.createRadialGradient(465, 260, 6, 465, 260, 150);
      lampGlow.addColorStop(0, `rgba(255, 217, 138, ${0.5 * flicker})`);
      lampGlow.addColorStop(1, 'rgba(255, 217, 138, 0)');
      ctx.fillStyle = lampGlow;
      ctx.fillRect(315, 110, 300, 300);
      ctx.strokeStyle = '#2e2a3a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(465, 200);
      ctx.lineTo(465, 240);
      ctx.stroke();
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(448, 240, 34, 44);
      ctx.fillStyle = `rgba(255, 233, 176, ${flicker})`;
      ctx.fillRect(454, 248, 22, 28);
      ctx.fillStyle = '#2e2a3a';
      ctx.fillRect(444, 284, 42, 6);
      ctx.fillStyle = '#5a3d28';
      ctx.fillRect(120, 500, 90, 150);
      ctx.fillStyle = '#7a5430';
      ctx.fillRect(120, 500, 90, 12);
      ctx.fillStyle = '#4a3220';
      ctx.fillRect(220, 540, 80, 110);
      ctx.fillStyle = '#6b4a2e';
      ctx.fillRect(220, 540, 80, 10);
      ctx.fillStyle = '#8a6238';
      ctx.beginPath();
      ctx.ellipse(170, 480, 46, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5a3d28';
      ctx.beginPath();
      ctx.ellipse(255, 525, 38, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2b2118';
      ctx.fillRect(700, 480, 220, 150);
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 4;
      ctx.strokeRect(706, 486, 208, 138);
      ctx.fillStyle = '#3a2f28';
      ctx.fillRect(706, 486, 208, 12);
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(790, 540, 40, 14);
      ctx.beginPath();
      ctx.arc(810, 528, 8, 0, Math.PI * 2);
      ctx.fill();
      if (flags.prismFound) {
        ctx.fillStyle = 'rgba(244, 232, 200, 0.9)';
        ctx.beginPath();
        ctx.moveTo(760, 560);
        ctx.lineTo(790, 530);
        ctx.lineTo(820, 560);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255, 233, 176, 0.10)';
      ctx.beginPath();
      ctx.ellipse(640, 640, 320, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 232, 200, 0.18)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.moveTo(960 + i * 40, 300);
        ctx.quadraticCurveTo(980 + i * 40, 360, 960 + i * 40, 420);
        ctx.stroke();
      }
      ctx.fillStyle = '#4a3220';
      ctx.fillRect(0, GROUND_Y, 1280, 152);
      brushDabs(ctx, rng, 50, 0, GROUND_Y, 1280, 800, ['#3a2f28', '#5a3d28'], 8, 24, 0.5);
    },
    hotspots: [
      { id: 'seaChest', x: 700, y: 480, w: 220, h: 150, label: 'Sea-chest', verb: 'Pry open', walkTo: 780, action: 'useChest' },
      { id: 'barrels', x: 120, y: 470, w: 190, h: 180, label: 'Barrels', verb: 'Look at', walkTo: 220, action: 'examineBarrels' },
      { id: 'cellarLantern', x: 420, y: 200, w: 90, h: 130, label: 'Hanging lantern', verb: 'Look at', walkTo: 470, action: 'examineCellarLantern' },
      { id: 'cellarWindow', x: 1000, y: 120, w: 160, h: 160, label: 'Round window', verb: 'Look out', walkTo: 1060, action: 'examineCellarWindow' },
      { id: 'stairsUp', x: 0, y: 400, w: 120, h: 250, label: 'Up to the door', verb: 'Walk to', walkTo: 110, action: 'goBase' },
    ],
  },
  workshop: {
    id: 'workshop',
    name: 'The Workshop',
    walkMinX: 120,
    walkMaxX: 1160,
    paint(ctx, t, flags) {
      const rng = seededRandom(303);
      const grad = ctx.createLinearGradient(0, 0, 0, 650);
      grad.addColorStop(0, '#3a2f28');
      grad.addColorStop(1, '#6b4a2e');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1280, 650);
      ctx.fillStyle = '#2b2118';
      for (let i = 0; i < 6; i += 1) ctx.fillRect(120 + i * 200, 0, 8, 650);
      ctx.fillStyle = PALETTE.brassDark;
      ctx.beginPath();
      ctx.arc(1050, 190, 96, 0, Math.PI * 2);
      ctx.fill();
      const winGrad = ctx.createLinearGradient(0, 100, 0, 280);
      winGrad.addColorStop(0, '#e08a4e');
      winGrad.addColorStop(0.55, '#c96a5e');
      winGrad.addColorStop(1, '#1d3a4a');
      ctx.fillStyle = winGrad;
      ctx.beginPath();
      ctx.arc(1050, 190, 82, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe9b0';
      ctx.beginPath();
      ctx.arc(1050, 170, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 233, 176, 0.5)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.moveTo(980, 226 + i * 14);
        ctx.lineTo(1120, 226 + i * 14);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(43, 33, 24, 0.75)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(1050, 108);
      ctx.lineTo(1050, 272);
      ctx.moveTo(968, 190);
      ctx.lineTo(1132, 190);
      ctx.stroke();
      ctx.fillStyle = '#1d3a4a';
      ctx.beginPath();
      ctx.moveTo(990, 280);
      ctx.lineTo(1030, 250);
      ctx.lineTo(1070, 280);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = PALETTE.woodDark;
      ctx.fillRect(120, 470, 420, 30);
      ctx.fillRect(140, 500, 16, 150);
      ctx.fillRect(504, 500, 16, 150);
      ctx.fillStyle = PALETTE.brass;
      ctx.beginPath();
      ctx.arc(330, 430, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = flags.lensClean ? 'rgba(255, 233, 176, 0.85)' : 'rgba(40, 34, 30, 0.9)';
      ctx.beginPath();
      ctx.arc(330, 430, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.brassDark;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(330, 430, 42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#5a3d28';
      ctx.fillRect(620, 400, 180, 250);
      ctx.fillStyle = '#7a5430';
      ctx.fillRect(636, 416, 148, 60);
      ctx.fillRect(636, 492, 148, 60);
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(700, 440, 20, 12);
      ctx.fillRect(700, 516, 20, 12);
      ctx.fillStyle = '#5a3d28';
      ctx.fillRect(0, GROUND_Y, 1280, 152);
      brushDabs(ctx, rng, 40, 0, GROUND_Y, 1280, 800, ['#4a3220', '#7a5430'], 8, 22, 0.5);
      ctx.fillStyle = 'rgba(255, 217, 138, 0.08)';
      ctx.beginPath();
      ctx.moveTo(1050, 280);
      ctx.lineTo(880, 650);
      ctx.lineTo(1220, 650);
      ctx.closePath();
      ctx.fill();
    },
    hotspots: [
      { id: 'lens', x: 280, y: 380, w: 110, h: 110, label: 'Great lens', verb: 'Clean', walkTo: 330, action: 'useLens' },
      { id: 'drawer', x: 620, y: 400, w: 180, h: 250, label: 'Drawer', verb: 'Open', walkTo: 700, action: 'useDrawer' },
      { id: 'workbench', x: 120, y: 460, w: 420, h: 90, label: 'Workbench', verb: 'Look at', walkTo: 330, action: 'examineBench' },
      { id: 'window', x: 950, y: 90, w: 200, h: 200, label: 'Round window', verb: 'Look out', walkTo: 1020, action: 'examineWindow' },
      { id: 'stairsUp', x: 1150, y: 380, w: 130, h: 270, label: 'Spiral stair', verb: 'Climb', walkTo: 1140, action: 'goLamp' },
      { id: 'stairsDown', x: 0, y: 400, w: 110, h: 250, label: 'Down to the door', verb: 'Walk to', walkTo: 110, action: 'goBase' },
    ],
  },
  lamp: {
    id: 'lamp',
    name: 'The Lamp Room',
    walkMinX: 150,
    walkMaxX: 1130,
    paint(ctx, t, flags) {
      const rng = seededRandom(404);
      const grad = ctx.createLinearGradient(0, 0, 0, 650);
      grad.addColorStop(0, '#232038');
      grad.addColorStop(1, '#4a3a52');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1280, 650);
      ctx.fillStyle = PALETTE.brassDark;
      ctx.beginPath();
      ctx.arc(180, 200, 110, 0, Math.PI * 2);
      ctx.fill();
      const portGrad = ctx.createLinearGradient(0, 110, 0, 290);
      portGrad.addColorStop(0, '#e08a4e');
      portGrad.addColorStop(0.55, '#c96a5e');
      portGrad.addColorStop(1, '#1d3a4a');
      ctx.fillStyle = portGrad;
      ctx.beginPath();
      ctx.arc(180, 200, 92, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe9b0';
      ctx.beginPath();
      ctx.arc(180, 180, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 233, 176, 0.5)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.moveTo(100, 236 + i * 14);
        ctx.lineTo(260, 236 + i * 14);
        ctx.stroke();
      }
      ctx.fillStyle = '#1d3a4a';
      ctx.beginPath();
      ctx.moveTo(60, 320);
      ctx.lineTo(300, 320);
      ctx.lineTo(260, 420);
      ctx.lineTo(100, 420);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = PALETTE.brassDark;
      ctx.beginPath();
      ctx.arc(1100, 200, 110, 0, Math.PI * 2);
      ctx.fill();
      const seaGrad = ctx.createLinearGradient(0, 110, 0, 290);
      seaGrad.addColorStop(0, '#2b3a67');
      seaGrad.addColorStop(0.6, '#3f7d8c');
      seaGrad.addColorStop(1, '#1d3a4a');
      ctx.fillStyle = seaGrad;
      ctx.beginPath();
      ctx.arc(1100, 200, 92, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe9b0';
      ctx.beginPath();
      ctx.arc(1100, 160, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 233, 176, 0.45)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.moveTo(1020, 226 + i * 14);
        ctx.lineTo(1180, 226 + i * 14);
        ctx.stroke();
      }
      ctx.fillStyle = PALETTE.stoneDark;
      ctx.fillRect(560, 380, 160, 270);
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(560, 380, 160, 10);
      ctx.fillRect(560, 470, 160, 6);
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(596, 296, 88, 96);
      ctx.strokeStyle = PALETTE.brassDark;
      ctx.lineWidth = 4;
      ctx.strokeRect(596, 296, 88, 96);
      const lensGlow = ctx.createRadialGradient(640, 344, 4, 640, 344, 34);
      if (flags.lampLit) {
        lensGlow.addColorStop(0, '#fff6d8');
        lensGlow.addColorStop(1, '#ffd98a');
      } else {
        lensGlow.addColorStop(0, '#5a6a8a');
        lensGlow.addColorStop(1, '#2e2a3a');
      }
      ctx.fillStyle = lensGlow;
      ctx.beginPath();
      ctx.arc(640, 344, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 233, 176, 0.6)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(640, 344, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(640, 344, 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = flags.wickInstalled ? '#f4e8c8' : '#2e2a3a';
      ctx.fillRect(636, 296, 8, 26);
      if (flags.lampLit) {
        const beam = ctx.createLinearGradient(680, 345, 1280, 345);
        beam.addColorStop(0, 'rgba(255, 233, 176, 0.5)');
        beam.addColorStop(1, 'rgba(255, 233, 176, 0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(680, 320);
        ctx.lineTo(1280, 240);
        ctx.lineTo(1280, 450);
        ctx.lineTo(680, 370);
        ctx.closePath();
        ctx.fill();
        if (flags.prismInstalled) {
          const beam2 = ctx.createLinearGradient(680, 345, 1280, 345);
          beam2.addColorStop(0, 'rgba(255, 246, 216, 0.55)');
          beam2.addColorStop(1, 'rgba(255, 246, 216, 0)');
          ctx.fillStyle = beam2;
          ctx.beginPath();
          ctx.moveTo(680, 330);
          ctx.lineTo(1280, 180);
          ctx.lineTo(1280, 500);
          ctx.lineTo(680, 360);
          ctx.closePath();
          ctx.fill();
        }
        const glow = ctx.createRadialGradient(640, 345, 10, 640, 345, 320);
        glow.addColorStop(0, 'rgba(255, 217, 138, 0.5)');
        glow.addColorStop(1, 'rgba(255, 217, 138, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(320, 25, 640, 640);
      }
      if (flags.prismInstalled) {
        ctx.fillStyle = 'rgba(216, 228, 240, 0.95)';
        ctx.beginPath();
        ctx.moveTo(640, 296);
        ctx.lineTo(656, 322);
        ctx.lineTo(624, 322);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#8fa8c8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(640, 296);
        ctx.lineTo(656, 322);
        ctx.lineTo(624, 322);
        ctx.closePath();
        ctx.stroke();
      }
      ctx.fillStyle = PALETTE.brass;
      ctx.beginPath();
      ctx.arc(880, 560, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.brassDark;
      ctx.beginPath();
      ctx.arc(880, 560, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5a3d28';
      ctx.fillRect(0, GROUND_Y, 1280, 152);
      brushDabs(ctx, rng, 40, 0, GROUND_Y, 1280, 800, ['#4a3220', '#7a5430'], 8, 22, 0.5);
    },
    hotspots: [
      { id: 'assembly', x: 580, y: 280, w: 130, h: 370, label: 'Lamp housing', verb: 'Use', walkTo: 640, action: 'useLamp' },
      { id: 'crank', x: 840, y: 510, w: 90, h: 100, label: 'Crank', verb: 'Turn', walkTo: 880, action: 'useCrank' },
      { id: 'lampWindow', x: 1010, y: 90, w: 180, h: 230, label: 'Sea window', verb: 'Look out', walkTo: 1060, action: 'examineLampWindow' },
      { id: 'stairsDown', x: 0, y: 400, w: 130, h: 250, label: 'Down to workshop', verb: 'Walk to', walkTo: 120, action: 'goWorkshop' },
    ],
  },
};

export { drawMiri, drawTam };
