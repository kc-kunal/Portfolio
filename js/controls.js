/**
 * Controls System - 1st Person Walkthrough, Smooth Cinematic Teleportation,
 * Mobile Touch Joystick & Proximity Sensor
 */

class WalkthroughControls {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;

    // Movement state
    this.keys = { forward: false, backward: false, left: false, right: false };
    this.moveSpeed = 4.2; // meters/sec
    this.lookSpeed = 0.0022;

    // Camera rotation angles
    this.yaw = 0;   // horizontal rotation (radians)
    this.pitch = 0; // vertical rotation (radians)

    // Mouse drag state
    this.isDragging = false;
    this.prevMouse = { x: 0, y: 0 };

    // Mobile touch state
    this.touchJoystick = { active: false, startX: 0, startY: 0, deltaX: 0, deltaY: 0 };
    this.touchLook = { active: false, prevX: 0, prevY: 0 };

    // Head bobbing
    this.headBobTimer = 0;
    this.baseEyeHeight = 1.65;

    // Room boundaries
    this.bounds = {
      minX: -12.5,
      maxX: 12.5,
      minZ: -9.2,
      maxZ: 8.5
    };

    // Transition state
    this.isTransitioning = false;
    this.transitionStart = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
    this.transitionEnd = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
    this.transitionProgress = 0;
    this.transitionDuration = 1.4; // seconds

    // Proximity state
    this.currentNearbyStation = null;

    this.initEvents();
  }

  initEvents() {
    // Keyboard
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.onKeyUp(e));

    // Mouse look (Drag or Pointer Lock)
    this.domElement.addEventListener('mousedown', (e) => {
      // Don't drag if clicking UI or modal
      if (e.target.closest('#modal-container') || e.target.closest('#hud-nav') || e.target.closest('#minimap-container')) return;
      this.isDragging = true;
      this.prevMouse.x = e.clientX;
      this.prevMouse.y = e.clientY;
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging || this.isTransitioning) return;
      const dx = e.clientX - this.prevMouse.x;
      const dy = e.clientY - this.prevMouse.y;
      this.prevMouse.x = e.clientX;
      this.prevMouse.y = e.clientY;

      this.yaw -= dx * this.lookSpeed;
      this.pitch -= dy * this.lookSpeed;
      this.pitch = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, this.pitch));
    });

    // Touch controls for mobile
    this.setupTouchControls();
  }

  setupTouchControls() {
    const joyZone = document.getElementById('touch-joystick-zone');
    const joyKnob = document.getElementById('touch-joystick-knob');

    if (!joyZone) return;

    joyZone.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      const rect = joyZone.getBoundingClientRect();
      this.touchJoystick.active = true;
      this.touchJoystick.startX = rect.left + rect.width / 2;
      this.touchJoystick.startY = rect.top + rect.height / 2;
      this.updateJoystick(touch.clientX, touch.clientY, joyKnob);
    }, { passive: false });

    window.addEventListener('touchmove', (e) => {
      if (!this.touchJoystick.active) return;
      for (let i = 0; i < e.touches.length; i++) {
        const touch = e.touches[i];
        if (touch.target.closest('#touch-joystick-zone')) {
          this.updateJoystick(touch.clientX, touch.clientY, joyKnob);
        }
      }
    }, { passive: false });

    window.addEventListener('touchend', () => {
      this.touchJoystick.active = false;
      this.touchJoystick.deltaX = 0;
      this.touchJoystick.deltaY = 0;
      if (joyKnob) {
        joyKnob.style.transform = 'translate(-50%, -50%)';
      }
    });

    // Touch Look (Right side swipe)
    this.domElement.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      if (touch.clientX > window.innerWidth * 0.4 && !e.target.closest('#modal-container') && !e.target.closest('#hud-nav')) {
        this.touchLook.active = true;
        this.touchLook.prevX = touch.clientX;
        this.touchLook.prevY = touch.clientY;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!this.touchLook.active || this.isTransitioning) return;
      const touch = e.touches[0];
      const dx = touch.clientX - this.touchLook.prevX;
      const dy = touch.clientY - this.touchLook.prevY;
      this.touchLook.prevX = touch.clientX;
      this.touchLook.prevY = touch.clientY;

      this.yaw -= dx * this.lookSpeed * 1.5;
      this.pitch -= dy * this.lookSpeed * 1.5;
      this.pitch = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, this.pitch));
    }, { passive: true });

    window.addEventListener('touchend', () => {
      this.touchLook.active = false;
    });
  }

  updateJoystick(cx, cy, knob) {
    const dx = cx - this.touchJoystick.startX;
    const dy = cy - this.touchJoystick.startY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxDist = 45;

    const angle = Math.atan2(dy, dx);
    const clampedDist = Math.min(dist, maxDist);

    const nx = Math.cos(angle) * clampedDist;
    const ny = Math.sin(angle) * clampedDist;

    this.touchJoystick.deltaX = nx / maxDist;
    this.touchJoystick.deltaY = ny / maxDist;

    if (knob) {
      knob.style.transform = `translate(calc(-50% + ${nx}px), calc(-50% + ${ny}px))`;
    }
  }

  onKeyDown(e) {
    if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      return;
    }

    switch (e.code) {
      case 'KeyW':
      case 'ArrowUp':
        this.keys.forward = true;
        break;
      case 'KeyS':
      case 'ArrowDown':
        this.keys.backward = true;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        this.keys.left = true;
        break;
      case 'KeyD':
      case 'ArrowRight':
        this.keys.right = true;
        break;
      case 'KeyE':
        // Proximity interact
        if (this.currentNearbyStation) {
          window.soundEngine.playClick();
          window.app.openStationModal(this.currentNearbyStation.id);
        }
        break;
    }
  }

  onKeyUp(e) {
    switch (e.code) {
      case 'KeyW':
      case 'ArrowUp':
        this.keys.forward = false;
        break;
      case 'KeyS':
      case 'ArrowDown':
        this.keys.backward = false;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        this.keys.left = false;
        break;
      case 'KeyD':
      case 'ArrowRight':
        this.keys.right = false;
        break;
    }
  }

  // --- Smooth Cinematic Teleportation ---
  flyToStation(station) {
    this.isTransitioning = true;
    this.transitionProgress = 0;

    // Start coordinates
    this.transitionStart.pos.copy(this.camera.position);

    // Current forward vector
    const currentDir = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
    this.transitionStart.look.copy(this.camera.position).add(currentDir);

    // End coordinates
    this.transitionEnd.pos.set(station.position.x, station.position.y, station.position.z);
    this.transitionEnd.look.set(station.target.x, station.target.y, station.target.z);

    // Target yaw and pitch to face destination
    const targetDir = new THREE.Vector3().subVectors(this.transitionEnd.look, this.transitionEnd.pos).normalize();
    this.targetYaw = Math.atan2(-targetDir.x, -targetDir.z);
    this.targetPitch = Math.asin(targetDir.y);

    window.soundEngine.playWhoosh();
  }

  easeInOutCubic(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  update(delta) {
    // 1. If transitioning smoothly
    if (this.isTransitioning) {
      this.transitionProgress += delta / this.transitionDuration;
      if (this.transitionProgress >= 1) {
        this.transitionProgress = 1;
        this.isTransitioning = false;
        this.yaw = this.targetYaw;
        this.pitch = this.targetPitch;
      }

      const t = this.easeInOutCubic(this.transitionProgress);

      // Interpolate position with subtle elevation arc
      const currentPos = new THREE.Vector3().lerpVectors(this.transitionStart.pos, this.transitionEnd.pos, t);
      currentPos.y += Math.sin(t * Math.PI) * 0.45; // Smooth lift
      this.camera.position.copy(currentPos);

      // Interpolate lookAt
      const currentLook = new THREE.Vector3().lerpVectors(this.transitionStart.look, this.transitionEnd.look, t);
      this.camera.lookAt(currentLook);
      return;
    }

    // 2. Normal First-Person Walk
    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const moveDir = new THREE.Vector3();

    // Keyboard inputs
    if (this.keys.forward) moveDir.add(forward);
    if (this.keys.backward) moveDir.sub(forward);
    if (this.keys.right) moveDir.add(right);
    if (this.keys.left) moveDir.sub(right);

    // Mobile joystick input
    if (this.touchJoystick.active) {
      moveDir.addScaledVector(forward, -this.touchJoystick.deltaY);
      moveDir.addScaledVector(right, this.touchJoystick.deltaX);
    }

    const isMoving = moveDir.lengthSq() > 0.001;

    if (isMoving) {
      moveDir.normalize();
      this.camera.position.addScaledVector(moveDir, this.moveSpeed * delta);

      // Play footsteps
      window.soundEngine.playFootstep();

      // Head bobbing
      this.headBobTimer += delta * 12;
      this.camera.position.y = this.baseEyeHeight + Math.sin(this.headBobTimer) * 0.04;
    } else {
      // Settle eye height
      this.camera.position.y += (this.baseEyeHeight - this.camera.position.y) * 0.1;
    }

    // Keep within room walls
    this.camera.position.x = Math.max(this.bounds.minX, Math.min(this.bounds.maxX, this.camera.position.x));
    this.camera.position.z = Math.max(this.bounds.minZ, Math.min(this.bounds.maxZ, this.camera.position.z));

    // Update camera view rotation
    const euler = new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ');
    this.camera.quaternion.setFromEuler(euler);

    // 3. Proximity sensor check
    this.checkProximity();
  }

  checkProximity() {
    let closestStation = null;
    let minDist = 3.6; // interaction radius

    PORTFOLIO_DATA.stations.forEach(station => {
      const dx = this.camera.position.x - station.position.x;
      const dz = this.camera.position.z - station.position.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < minDist) {
        minDist = dist;
        closestStation = station;
      }
    });

    const promptEl = document.getElementById('proximity-prompt');
    if (!promptEl) return;

    if (closestStation) {
      if (this.currentNearbyStation !== closestStation) {
        this.currentNearbyStation = closestStation;
        window.soundEngine.playProximityChime();
        promptEl.classList.remove('hidden');
        promptEl.innerHTML = `
          <div class="prompt-badge">📍 ${closestStation.name}</div>
          <div class="prompt-text">Press <strong>[ E ]</strong> or Tap Here to View</div>
        `;
        promptEl.onclick = () => window.app.openStationModal(closestStation.id);
      }
    } else {
      if (this.currentNearbyStation) {
        this.currentNearbyStation = null;
        promptEl.classList.add('hidden');
      }
    }
  }
}

window.WalkthroughControls = WalkthroughControls;
