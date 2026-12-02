/**
 * Minimap HUD - Architectural Floor Plan for Kunal's 3D Studio House
 * Renders real-time player position, view direction, and room click-to-teleport.
 */

class MiniMap {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.width = this.canvas.width = 180;
    this.height = this.canvas.height = 180;

    // World coordinate mapping
    // World bounds: X from -14 to +14 (range 28), Z from -12 to +10 (range 22)
    this.worldBounds = {
      minX: -14, maxX: 14,
      minZ: -12, maxZ: 10
    };

    this.rooms = [
      { id: 'entrance', name: 'Entrance', x: -8, z: 6, radius: 2.8, color: 'rgba(14, 165, 233, 0.25)' },
      { id: 'about', name: 'Lounge', x: -6, z: -2, radius: 3.2, color: 'rgba(168, 85, 247, 0.25)' },
      { id: 'skills', name: 'Workstation', x: 5, z: -3, radius: 3.2, color: 'rgba(16, 185, 129, 0.25)' },
      { id: 'projects', name: 'Gallery', x: 8, z: 3, radius: 3.0, color: 'rgba(245, 158, 11, 0.25)' },
      { id: 'contact', name: 'Balcony', x: 0, z: -8, radius: 3.0, color: 'rgba(236, 72, 153, 0.25)' }
    ];

    this.player = { x: -8, z: 6, rotY: 0 };
    this.setupEvents();
  }

  worldToMap(wx, wz) {
    const normX = (wx - this.worldBounds.minX) / (this.worldBounds.maxX - this.worldBounds.minX);
    const normZ = (wz - this.worldBounds.minZ) / (this.worldBounds.maxZ - this.worldBounds.minZ);
    // Invert Z because screen Y goes down, but world Z goes forward (negative Z is forward)
    return {
      x: 15 + normX * (this.width - 30),
      y: 15 + normZ * (this.height - 30)
    };
  }

  mapToWorld(mx, my) {
    const normX = (mx - 15) / (this.width - 30);
    const normZ = (my - 15) / (this.height - 30);
    return {
      x: this.worldBounds.minX + normX * (this.worldBounds.maxX - this.worldBounds.minX),
      z: this.worldBounds.minZ + normZ * (this.worldBounds.maxZ - this.worldBounds.minZ)
    };
  }

  setupEvents() {
    this.canvas.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left) * (this.width / rect.width);
      const my = (e.clientY - rect.top) * (this.height / rect.height);
      const worldPos = this.mapToWorld(mx, my);

      // Find nearest station
      let closest = null;
      let minDist = 4;
      this.rooms.forEach(room => {
        const dx = room.x - worldPos.x;
        const dz = room.z - worldPos.z;
        const d = Math.sqrt(dx * dx + dz * dz);
        if (d < minDist) {
          minDist = d;
          closest = room.id;
        }
      });

      if (closest && window.app && window.app.travelToStation) {
        window.soundEngine.playClick();
        window.app.travelToStation(closest);
      }
    });
  }

  update(playerX, playerZ, cameraRotY) {
    this.player.x = playerX;
    this.player.z = playerZ;
    this.player.rotY = cameraRotY;
    this.render();
  }

  render() {
    if (!this.ctx) return;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, this.width, this.height);

    // Background architectural blueprint
    ctx.fillStyle = 'rgba(10, 15, 29, 0.85)';
    ctx.fillRect(0, 0, this.width, this.height);

    // Floor outline
    const p1 = this.worldToMap(-12, -10);
    const p2 = this.worldToMap(12, 8);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(p1.x, p1.y, p2.x - p1.x, p2.y - p1.y);

    // Grid dots
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    for (let x = 20; x < this.width - 20; x += 15) {
      for (let y = 20; y < this.height - 20; y += 15) {
        ctx.fillRect(x, y, 1.2, 1.2);
      }
    }

    // Balcony zone outline
    const b1 = this.worldToMap(-5, -10.5);
    const b2 = this.worldToMap(5, -7.5);
    ctx.fillStyle = 'rgba(236, 72, 153, 0.12)';
    ctx.fillRect(b1.x, b1.y, b2.x - b1.x, b2.y - b1.y);
    ctx.strokeStyle = 'rgba(236, 72, 153, 0.4)';
    ctx.strokeRect(b1.x, b1.y, b2.x - b1.x, b2.y - b1.y);

    // Room zones
    this.rooms.forEach(room => {
      const pos = this.worldToMap(room.x, room.z);
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = room.color;
      ctx.fill();
      ctx.strokeStyle = room.color.replace('0.25', '0.65');
      ctx.lineWidth = 1;
      ctx.stroke();

      // Room label
      ctx.fillStyle = 'rgba(226, 232, 240, 0.75)';
      ctx.font = '8px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(room.name, pos.x, pos.y + 3);
    });

    // Player position and vision cone
    const pPos = this.worldToMap(this.player.x, this.player.z);

    // Vision cone
    const viewAngle = -this.player.rotY + Math.PI / 2;
    const coneLen = 22;
    const coneSpread = 0.5;

    ctx.beginPath();
    ctx.moveTo(pPos.x, pPos.y);
    ctx.arc(pPos.x, pPos.y, coneLen, viewAngle - coneSpread, viewAngle + coneSpread);
    ctx.closePath();
    const coneGrad = ctx.createRadialGradient(pPos.x, pPos.y, 2, pPos.x, pPos.y, coneLen);
    coneGrad.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
    coneGrad.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
    ctx.fillStyle = coneGrad;
    ctx.fill();

    // Player dot
    ctx.beginPath();
    ctx.arc(pPos.x, pPos.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#38bdf8';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Player border
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
}

window.MiniMap = MiniMap;
