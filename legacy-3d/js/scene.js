/**
 * 3D House Scene Engine - Kunal Choudhary's Virtual Studio Penthouse
 * Built with Three.js (Procedural Architecture, PBR Materials, Lighting, Interior Design)
 */

class HouseScene {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.width = this.container.clientWidth;
    this.height = this.container.clientHeight;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.interactiveObjects = [];
    this.animatedObjects = [];
    this.particles = null;

    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.hoveredObject = null;

    this.init();
  }

  init() {
    // 1. Scene setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0f1d);
    this.scene.fog = new THREE.FogExp2(0x0b1329, 0.025);

    // 2. Camera setup
    this.camera = new THREE.PerspectiveCamera(65, this.width / this.height, 0.1, 100);
    // Start at entrance
    this.camera.position.set(-8, 1.65, 6);
    this.camera.lookAt(-8, 1.65, 0);

    // 3. Renderer setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.container.appendChild(this.renderer.domElement);

    // 4. Build Environment
    this.setupLighting();
    this.buildHouseArchitecture();
    this.buildEntranceFoyer();
    this.buildLivingLounge();
    this.buildTechWorkstation();
    this.buildProjectGallery();
    this.buildSkylineBalcony();
    this.buildAmbientDust();

    // 5. Events
    this.setupInteractivity();
    window.addEventListener('resize', () => this.onWindowResize());
  }

  // --- Lighting System ---
  setupLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    this.scene.add(ambientLight);

    // Natural Moonlight / City Glow through panoramic window
    const moonLight = new THREE.DirectionalLight(0x7dd3fc, 0.9);
    moonLight.position.set(0, 10, -18);
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.width = 2048;
    moonLight.shadow.mapSize.height = 2048;
    moonLight.shadow.camera.near = 1;
    moonLight.shadow.camera.far = 40;
    moonLight.shadow.camera.left = -16;
    moonLight.shadow.camera.right = 16;
    moonLight.shadow.camera.top = 16;
    moonLight.shadow.camera.bottom = -16;
    moonLight.shadow.bias = -0.0005;
    this.scene.add(moonLight);

    // Interior Warm Spotlights
    // Workstation spot
    const workSpot = new THREE.SpotLight(0x38bdf8, 1.8, 14, Math.PI / 4, 0.4, 1);
    workSpot.position.set(5, 4.4, -3);
    workSpot.target.position.set(5, 0.8, -4);
    this.scene.add(workSpot);
    this.scene.add(workSpot.target);

    // Living Lounge warm lamp
    const loungeLight = new THREE.PointLight(0xfef08a, 1.4, 12, 1.2);
    loungeLight.position.set(-6, 3.2, -2);
    this.scene.add(loungeLight);

    // Gallery accent light
    const gallerySpot = new THREE.SpotLight(0xf8fafc, 1.6, 15, Math.PI / 3, 0.5, 1);
    gallerySpot.position.set(6, 4.2, 3);
    gallerySpot.target.position.set(11, 2, 3);
    this.scene.add(gallerySpot);
    this.scene.add(gallerySpot.target);

    // Balcony blue neon ambiance
    const balconyLight = new THREE.PointLight(0x06b6d4, 1.5, 12, 1.5);
    balconyLight.position.set(0, 2.5, -9);
    this.scene.add(balconyLight);
  }

  // --- Procedural Textures ---
  createWoodParquetTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Rich dark walnut wood base
    ctx.fillStyle = '#241b16';
    ctx.fillRect(0, 0, 512, 512);

    const tileW = 128;
    const tileH = 64;

    for (let y = 0; y < 512; y += tileH) {
      for (let x = 0; x < 512; x += tileW) {
        const offset = (Math.floor(y / tileH) % 2 === 0) ? 0 : tileW / 2;
        const tx = (x + offset) % 512;

        // Wood plank color variations
        const lightness = 28 + Math.floor(Math.random() * 12);
        ctx.fillStyle = `hsl(26, 32%, ${lightness}%)`;
        ctx.fillRect(tx + 2, y + 2, tileW - 4, tileH - 4);

        // Wood grain lines
        ctx.strokeStyle = `hsl(26, 36%, ${lightness - 6}%)`;
        ctx.lineWidth = 1;
        for (let g = 0; g < 4; g++) {
          const gy = y + 8 + g * 12 + Math.random() * 4;
          ctx.beginPath();
          ctx.moveTo(tx + 4, gy);
          ctx.lineTo(tx + tileW - 4, gy + (Math.random() - 0.5) * 4);
          ctx.stroke();
        }

        // Seams
        ctx.strokeStyle = '#120d0a';
        ctx.lineWidth = 2;
        ctx.strokeRect(tx, y, tileW, tileH);
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(8, 8);
    return texture;
  }

  createRugTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 256, 256);

    // Geometric lines
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(30, 30);
    ctx.lineTo(226, 30);
    ctx.lineTo(128, 226);
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, 176, 176);

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }

  // --- Architectural Structure ---
  buildHouseArchitecture() {
    // 1. Main Parquet Floor
    const floorGeo = new THREE.PlaneGeometry(28, 22);
    const floorMat = new THREE.MeshStandardMaterial({
      map: this.createWoodParquetTexture(),
      roughness: 0.35,
      metalness: 0.15
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -1);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // 2. Ceiling
    const ceilingGeo = new THREE.PlaneGeometry(28, 22);
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.9,
      metalness: 0.05
    });
    const ceiling = new THREE.Mesh(ceilingGeo, ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 4.8, -1);
    this.scene.add(ceiling);

    // Modern Ceiling Beams with recessed warm LED strips
    for (let x = -10; x <= 10; x += 5) {
      const beamGeo = new THREE.BoxGeometry(0.3, 0.25, 20);
      const beamMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(x, 4.7, -1);
      this.scene.add(beam);

      // LED strip underneath
      const ledGeo = new THREE.BoxGeometry(0.08, 0.02, 19.6);
      const ledMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd });
      const led = new THREE.Mesh(ledGeo, ledMat);
      led.position.set(x, 4.56, -1);
      this.scene.add(led);
    }

    // 3. Walls
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.85 });
    const darkAccentMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });

    // South Wall (Behind Entrance)
    const southWall = new THREE.Mesh(new THREE.BoxGeometry(28, 4.8, 0.4), wallMat);
    southWall.position.set(0, 2.4, 9.8);
    southWall.receiveShadow = true;
    this.scene.add(southWall);

    // West Wall (Left side)
    const westWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.8, 22), wallMat);
    westWall.position.set(-13.8, 2.4, -1);
    westWall.receiveShadow = true;
    this.scene.add(westWall);

    // East Wall (Right side - Gallery Wall with dark acoustic treatment)
    const eastWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.8, 22), darkAccentMat);
    eastWall.position.set(13.8, 2.4, -1);
    eastWall.receiveShadow = true;
    this.scene.add(eastWall);

    // North Wall with Panoramic Opening (Glass wall to balcony)
    // Left section
    const northWallL = new THREE.Mesh(new THREE.BoxGeometry(8, 4.8, 0.4), wallMat);
    northWallL.position.set(-9.8, 2.4, -10);
    this.scene.add(northWallL);

    // Right section
    const northWallR = new THREE.Mesh(new THREE.BoxGeometry(8, 4.8, 0.4), wallMat);
    northWallR.position.set(9.8, 2.4, -10);
    this.scene.add(northWallR);

    // Top lintel above panoramic window
    const northLintel = new THREE.Mesh(new THREE.BoxGeometry(12, 0.8, 0.4), wallMat);
    northLintel.position.set(0, 4.4, -10);
    this.scene.add(northLintel);

    // Baseboards (Skirting boards)
    this.buildBaseboards();
  }

  buildBaseboards() {
    const bbMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
    const bbGeoX = new THREE.BoxGeometry(28, 0.15, 0.08);
    const bbGeoZ = new THREE.BoxGeometry(0.08, 0.15, 22);

    const bbSouth = new THREE.Mesh(bbGeoX, bbMat);
    bbSouth.position.set(0, 0.075, 9.55);
    this.scene.add(bbSouth);

    const bbWest = new THREE.Mesh(bbGeoZ, bbMat);
    bbWest.position.set(-13.55, 0.075, -1);
    this.scene.add(bbWest);

    const bbEast = new THREE.Mesh(bbGeoZ, bbMat);
    bbEast.position.set(13.55, 0.075, -1);
    this.scene.add(bbEast);
  }

  // --- Zone 1: Entrance Foyer ---
  buildEntranceFoyer() {
    const foyerGroup = new THREE.Group();

    // 1. Entrance Double Door on South Wall
    const doorFrameMat = new THREE.MeshStandardMaterial({ color: 0x111827 });
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.2, 0.1), doorFrameMat);
    doorFrame.position.set(-8, 1.6, 9.6);
    foyerGroup.add(doorFrame);

    const doorWoodMat = new THREE.MeshStandardMaterial({ color: 0x3e2723, roughness: 0.4 });
    const doorL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.0, 0.06), doorWoodMat);
    doorL.position.set(-8.6, 1.6, 9.62);
    foyerGroup.add(doorL);

    const doorR = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.0, 0.06), doorWoodMat);
    doorR.position.set(-7.4, 1.6, 9.62);
    foyerGroup.add(doorR);

    // Long brushed metal door handles
    const handleMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.1 });
    const handleL = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.8), handleMat);
    handleL.position.set(-8.15, 1.5, 9.68);
    foyerGroup.add(handleL);

    const handleR = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.8), handleMat);
    handleR.position.set(-7.85, 1.5, 9.68);
    foyerGroup.add(handleR);

    // 2. Foyer Console Table
    const tableMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.4 });
    const consoleTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 0.5), tableMat);
    consoleTop.position.set(-8, 0.9, 8.8);
    foyerGroup.add(consoleTop);

    // Table legs
    const legGeo = new THREE.BoxGeometry(0.05, 0.9, 0.05);
    const legMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.2 }); // Gold finish
    [[-8.9, 8.65], [-8.9, 8.95], [-7.1, 8.65], [-7.1, 8.95]].forEach(pos => {
      const leg = new THREE.Mesh(legGeo, legMat);
      leg.position.set(pos[0], 0.45, pos[1]);
      foyerGroup.add(leg);
    });

    // 3. Holographic Welcome Beacon & Avatar Plaque
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load('assets/avatar.jpg', (avatarTex) => {
      avatarTex.encoding = THREE.sRGBEncoding;

      // Hologram Avatar Pedestal
      const holoFrameGeo = new THREE.BoxGeometry(1.4, 1.4, 0.06);
      const holoFrameMat = new THREE.MeshStandardMaterial({
        color: 0x0284c7,
        metalness: 0.8,
        roughness: 0.2,
        emissive: 0x0369a1,
        emissiveIntensity: 0.3
      });
      const holoFrame = new THREE.Mesh(holoFrameGeo, holoFrameMat);
      holoFrame.position.set(-8, 2.2, 8.8);

      const avatarMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.28, 1.28),
        new THREE.MeshBasicMaterial({ map: avatarTex })
      );
      avatarMesh.position.set(0, 0, 0.04);
      avatarMesh.rotation.y = Math.PI; // Face player coming in
      holoFrame.add(avatarMesh);

      // Make clickable
      holoFrame.userData = {
        type: 'station',
        id: 'about',
        title: 'Kunal Choudhary - Web Developer'
      };
      this.interactiveObjects.push(holoFrame);
      this.animatedObjects.push({
        mesh: holoFrame,
        baseY: 2.2,
        speed: 1.2,
        update: (time) => {
          holoFrame.position.y = 2.2 + Math.sin(time * 1.5) * 0.06;
        }
      });

      foyerGroup.add(holoFrame);
    });

    // Welcome glowing floor disc
    const beaconGeo = new THREE.RingGeometry(0.6, 0.9, 32);
    const beaconMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6
    });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.rotation.x = -Math.PI / 2;
    beacon.position.set(-8, 0.015, 6);
    foyerGroup.add(beacon);

    this.scene.add(foyerGroup);
  }

  // --- Zone 2: Living Lounge ---
  buildLivingLounge() {
    const loungeGroup = new THREE.Group();

    // 1. Designer Geometric Area Rug
    const rugGeo = new THREE.PlaneGeometry(5.4, 4.4);
    const rugMat = new THREE.MeshStandardMaterial({
      map: this.createRugTexture(),
      roughness: 0.9
    });
    const rug = new THREE.Mesh(rugGeo, rugMat);
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(-6, 0.01, -2);
    rug.receiveShadow = true;
    loungeGroup.add(rug);

    // 2. Modern L-Shaped Sectional Sofa
    const sofaMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.85 });
    const cushionMat = new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.9 });
    const accentCushionMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.7 });

    // Main sofa body
    const sofaMain = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.45, 1.2), sofaMat);
    sofaMain.position.set(-6, 0.28, -0.6);
    sofaMain.castShadow = true;
    loungeGroup.add(sofaMain);

    // Sofa backrest
    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.65, 0.35), sofaMat);
    sofaBack.position.set(-6, 0.7, 0.05);
    sofaBack.castShadow = true;
    loungeGroup.add(sofaBack);

    // Sofa L-Return (Chase)
    const sofaChase = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.45, 2.2), sofaMat);
    sofaChase.position.set(-4.8, 0.28, -1.9);
    sofaChase.castShadow = true;
    loungeGroup.add(sofaChase);

    // Cushions
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.15), accentCushionMat);
    c1.position.set(-7.2, 0.7, -0.2);
    c1.rotation.y = 0.2;
    loungeGroup.add(c1);

    const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.15), cushionMat);
    c2.position.set(-4.8, 0.7, -1.2);
    c2.rotation.y = -0.3;
    loungeGroup.add(c2);

    // 3. Low Marble Coffee Table
    const tableTopMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.15,
      metalness: 0.2
    });
    const coffeeTable = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.06, 32), tableTopMat);
    coffeeTable.position.set(-6.8, 0.35, -2.2);
    coffeeTable.castShadow = true;
    loungeGroup.add(coffeeTable);

    // Gold brass table base
    const tableBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.5, 0.32, 24),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.2 })
    );
    tableBase.position.set(-6.8, 0.17, -2.2);
    loungeGroup.add(tableBase);

    // 4. Modern Smart TV Wall Unit (Interactive Story Screen)
    const tvAccentWall = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 3.6, 0.15),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 })
    );
    tvAccentWall.position.set(-6, 2.2, -5.85);
    loungeGroup.add(tvAccentWall);

    // TV Bezel
    const tvBezel = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 2.1, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x05070c, roughness: 0.2, metalness: 0.8 })
    );
    tvBezel.position.set(-6, 2.3, -5.75);
    loungeGroup.add(tvBezel);

    // TV Display Canvas Texture (Displays Story & Play button)
    const tvCanvas = document.createElement('canvas');
    tvCanvas.width = 1024;
    tvCanvas.height = 576;
    const tvCtx = tvCanvas.getContext('2d');

    // TV Graphics
    tvCtx.fillStyle = '#0f172a';
    tvCtx.fillRect(0, 0, 1024, 576);

    // Gradient banner
    const grad = tvCtx.createLinearGradient(0, 0, 1024, 576);
    grad.addColorStop(0, '#0284c7');
    grad.addColorStop(1, '#9333ea');
    tvCtx.fillStyle = grad;
    tvCtx.fillRect(0, 0, 1024, 80);

    tvCtx.fillStyle = '#ffffff';
    tvCtx.font = 'bold 36px "Space Grotesk", sans-serif';
    tvCtx.fillText('KUNAL CHOUDHARY  |  DEV JOURNEY', 40, 55);

    tvCtx.fillStyle = '#38bdf8';
    tvCtx.font = 'bold 28px "Space Grotesk", sans-serif';
    tvCtx.fillText('★ Professional Web Developer (Joined Feb 2026)', 50, 150);

    tvCtx.fillStyle = '#e2e8f0';
    tvCtx.font = '22px "Outfit", sans-serif';
    tvCtx.fillText('• WordPress Architecture: Bricks, Elementor, Divi, Beaver, Gutenberg', 50, 205);
    tvCtx.fillText('• Custom Post Types (CPT) & Advanced Dynamic Archive Loops', 50, 250);
    tvCtx.fillText('• Single Post Custom Layouts & PHP UI Integration', 50, 295);
    tvCtx.fillText('• Frontend Engineering: React.js, ES6+, 100% Responsive Design', 50, 340);

    // Interactive Button
    tvCtx.fillStyle = '#38bdf8';
    tvCtx.roundRect ? tvCtx.roundRect(50, 410, 340, 70, 12) : tvCtx.fillRect(50, 410, 340, 70);
    tvCtx.fill();
    tvCtx.fillStyle = '#0f172a';
    tvCtx.font = 'bold 24px "Space Grotesk", sans-serif';
    tvCtx.fillText('▶ CLICK TO EXPLORE BIO', 80, 455);

    const tvScreenTex = new THREE.CanvasTexture(tvCanvas);
    const tvScreenMat = new THREE.MeshBasicMaterial({ map: tvScreenTex });
    const tvScreen = new THREE.Mesh(new THREE.PlaneGeometry(3.48, 1.98), tvScreenMat);
    tvScreen.position.set(-6, 2.3, -5.7);

    // Clickable TV
    tvScreen.userData = {
      type: 'station',
      id: 'about',
      title: 'About Kunal Choudhary'
    };
    this.interactiveObjects.push(tvScreen);
    loungeGroup.add(tvScreen);

    // 5. Arched Designer Floor Lamp
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.3 });
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.05, 24), lampMat);
    lampBase.position.set(-8.8, 0.025, -3.8);
    loungeGroup.add(lampBase);

    const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.6), lampMat);
    lampPole.position.set(-8.8, 1.3, -3.8);
    loungeGroup.add(lampPole);

    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.25, 0.35, 24, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, side: THREE.DoubleSide })
    );
    lampShade.position.set(-8.4, 2.6, -3.8);
    lampShade.rotation.z = -0.4;
    loungeGroup.add(lampShade);

    this.scene.add(loungeGroup);
  }

  // --- Zone 3: Tech Workstation (Skills Lab) ---
  buildTechWorkstation() {
    const labGroup = new THREE.Group();

    // 1. Executive Developer Desk
    const deskTopMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3 });
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 1.5), deskTopMat);
    deskTop.position.set(5, 0.88, -4.5);
    deskTop.castShadow = true;
    labGroup.add(deskTop);

    // Matte Black Steel Desk Legs
    const steelLegMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8, roughness: 0.3 });
    [[-1.6, -0.6], [-1.6, 0.6], [1.6, -0.6], [1.6, 0.6]].forEach(offset => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.88, 0.08), steelLegMat);
      leg.position.set(5 + offset[0], 0.44, -4.5 + offset[1]);
      labGroup.add(leg);
    });

    // 2. High-Tech Dual Curved Monitors
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load('assets/monitor_screen.jpg', (screenTex) => {
      screenTex.encoding = THREE.sRGBEncoding;

      // Monitor 1: Primary Ultrawide Curved Screen
      const monitorGeo = new THREE.BoxGeometry(2.0, 0.9, 0.06);
      const monitorBezelMat = new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.7, roughness: 0.3 });
      const monitor1 = new THREE.Mesh(monitorGeo, monitorBezelMat);
      monitor1.position.set(4.6, 1.55, -4.8);
      monitor1.rotation.y = 0.05;

      const screen1 = new THREE.Mesh(
        new THREE.PlaneGeometry(1.92, 0.84),
        new THREE.MeshBasicMaterial({ map: screenTex })
      );
      screen1.position.set(0, 0, 0.035);
      monitor1.add(screen1);
      labGroup.add(monitor1);

      // Monitor 2: Vertical Code/Preview Screen
      const monitor2 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.1, 0.06), monitorBezelMat);
      monitor2.position.set(6.0, 1.65, -4.7);
      monitor2.rotation.y = -0.3;

      const screen2 = new THREE.Mesh(
        new THREE.PlaneGeometry(0.64, 1.04),
        new THREE.MeshBasicMaterial({ color: 0x0284c7 })
      );
      screen2.position.set(0, 0, 0.035);
      monitor2.add(screen2);
      labGroup.add(monitor2);

      // Click monitor to open skills
      monitor1.userData = { type: 'station', id: 'skills', title: 'Tech Stack & Skills' };
      this.interactiveObjects.push(monitor1);
    });

    // Monitor Stands
    const standMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.9, roughness: 0.2 });
    const standPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.6), standMat);
    standPole.position.set(5.2, 1.18, -4.9);
    labGroup.add(standPole);

    // 3. RGB Mechanical Keyboard & Mouse Pad
    const padMat = new THREE.MeshStandardMaterial({ color: 0x0b0f19, roughness: 0.8 });
    const deskPad = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.005, 0.6), padMat);
    deskPad.position.set(4.8, 0.925, -4.1);
    labGroup.add(deskPad);

    // Keyboard
    const kbGeo = new THREE.BoxGeometry(0.7, 0.025, 0.25);
    const kbMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
    const keyboard = new THREE.Mesh(kbGeo, kbMat);
    keyboard.position.set(4.6, 0.94, -4.1);
    labGroup.add(keyboard);

    // RGB glow under keyboard
    const rgbStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.01, 0.27),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff })
    );
    rgbStrip.position.set(4.6, 0.93, -4.1);
    labGroup.add(rgbStrip);

    // Mouse
    const mouseMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.03, 0.16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
    );
    mouseMesh.position.set(5.2, 0.94, -4.1);
    labGroup.add(mouseMesh);

    // 4. Custom Liquid-Cooled Gaming/Developer PC Tower
    const pcCaseMat = new THREE.MeshStandardMaterial({ color: 0x0a0e17, metalness: 0.6, roughness: 0.2 });
    const pcCase = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.65, 0.6), pcCaseMat);
    pcCase.position.set(6.4, 1.25, -4.4);
    labGroup.add(pcCase);

    // Glass side panel
    const pcGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.55, 0.58),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.55,
        roughness: 0.1,
        metalness: 0.9
      })
    );
    pcGlass.rotation.y = -Math.PI / 2;
    pcGlass.position.set(6.22, 1.25, -4.4);
    labGroup.add(pcGlass);

    // PC RGB Fan
    const fanLight = new THREE.PointLight(0xa855f7, 1.2, 2.5);
    fanLight.position.set(6.3, 1.25, -4.4);
    labGroup.add(fanLight);

    // 5. Ergonomic High-Back Developer Chair
    const chairMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 });
    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.1, 0.7), chairMat);
    chairSeat.position.set(4.8, 0.55, -3.3);
    labGroup.add(chairSeat);

    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.95, 0.1), chairMat);
    chairBack.position.set(4.8, 1.05, -3.0);
    labGroup.add(chairBack);

    // 6. Floating Holographic 3D Skill Orbs (WordPress, PHP, React, Responsive)
    const skillsList = [
      { name: 'WordPress', color: 0x21759b, x: 3.5, y: 2.4, z: -4.4 },
      { name: 'Bricks & Elementor', color: 0x9333ea, x: 4.4, y: 2.7, z: -4.3 },
      { name: 'PHP & CPT', color: 0x787cb5, x: 5.4, y: 2.7, z: -4.3 },
      { name: 'React.js', color: 0x00d8ff, x: 6.3, y: 2.4, z: -4.4 }
    ];

    skillsList.forEach((sk, idx) => {
      const orbGeo = new THREE.SphereGeometry(0.18, 24, 24);
      const orbMat = new THREE.MeshStandardMaterial({
        color: sk.color,
        emissive: sk.color,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.8
      });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.set(sk.x, sk.y, sk.z);

      // Glowing outer ring
      const ringGeo = new THREE.TorusGeometry(0.26, 0.015, 12, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: sk.color });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      orb.add(ring);

      orb.userData = {
        type: 'station',
        id: 'skills',
        title: `${sk.name} Skill Matrix`
      };
      this.interactiveObjects.push(orb);

      this.animatedObjects.push({
        mesh: orb,
        baseY: sk.y,
        speed: 1.5 + idx * 0.3,
        update: (time) => {
          orb.position.y = sk.y + Math.sin(time * 2 + idx) * 0.08;
          ring.rotation.x = time * 1.5;
          ring.rotation.y = time * 2.0;
        }
      });

      labGroup.add(orb);
    });

    this.scene.add(labGroup);
  }

  // --- Zone 4: Project Showcase Gallery Wall ---
  buildProjectGallery() {
    const galleryGroup = new THREE.Group();

    // Showcase Gallery Wall mounted on East Wall (X: 13.5)
    // 4 Projects with large illuminated picture frames
    const projects = [
      {
        id: 'cafe-management',
        title: 'Cafe Item Management',
        subtitle: 'React 18 + Firebase + QR',
        texPath: 'assets/monitor_screen.jpg',
        z: -3.0
      },
      {
        id: 'invite-date',
        title: 'Invite Date Web App',
        subtitle: 'Interactive Gamified React',
        texPath: 'assets/skyline.jpg',
        z: 0.5
      },
      {
        id: 'wp-cpt-directory',
        title: 'WordPress CPT Architecture',
        subtitle: 'Bricks + Elementor + ACF',
        texPath: 'assets/monitor_screen.jpg',
        z: 4.0
      },
      {
        id: 'php-corporate-portal',
        title: 'PHP Corporate Business Portal',
        subtitle: 'PHP UI + Beaver Builder + Divi',
        texPath: 'assets/avatar.jpg',
        z: 7.5
      }
    ];

    const textureLoader = new THREE.TextureLoader();

    projects.forEach((proj, idx) => {
      // Gallery Frame Housing (Dark aluminum with gold trim)
      const frameGeo = new THREE.BoxGeometry(0.12, 2.2, 2.8);
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x090d16,
        metalness: 0.8,
        roughness: 0.2
      });
      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.set(13.45, 2.4, proj.z);

      // Gold inner bezel
      const bezelGeo = new THREE.BoxGeometry(0.13, 2.08, 2.68);
      const bezelMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.85,
        roughness: 0.2
      });
      const bezel = new THREE.Mesh(bezelGeo, bezelMat);
      frame.add(bezel);

      // Project Poster Image
      textureLoader.load(proj.texPath, (tex) => {
        tex.encoding = THREE.sRGBEncoding;
        const posterMat = new THREE.MeshBasicMaterial({ map: tex });
        const poster = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.9), posterMat);
        poster.rotation.y = -Math.PI / 2; // Facing into the room
        poster.position.set(-0.07, 0, 0);
        frame.add(poster);
      });

      // Ambient spotlight above each frame
      const spot = new THREE.SpotLight(0x38bdf8, 1.2, 6, Math.PI / 4, 0.4);
      spot.position.set(12.2, 4.2, proj.z);
      spot.target = frame;
      galleryGroup.add(spot);

      // Dedicated clickable inspection pod
      frame.userData = {
        type: 'project',
        id: proj.id,
        title: proj.title
      };
      this.interactiveObjects.push(frame);

      galleryGroup.add(frame);
    });

    this.scene.add(galleryGroup);
  }

  // --- Zone 5: Panoramic Balcony & Skyline Terrace ---
  buildSkylineBalcony() {
    const balconyGroup = new THREE.Group();

    // 1. Panoramic Floor-to-Ceiling Glass Wall (X: -6 to +6, Z: -10)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.95,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 1.5,
      reflectivity: 0.5
    });

    const glassWall = new THREE.Mesh(new THREE.BoxGeometry(12, 4.0, 0.08), glassMat);
    glassWall.position.set(0, 2.0, -10);
    balconyGroup.add(glassWall);

    // Matte Black Glass Frames (Mullions)
    const mullionMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 });
    [-6, -2, 2, 6].forEach(x => {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.0, 0.14), mullionMat);
      mul.position.set(x, 2.0, -10);
      balconyGroup.add(mul);
    });

    // 2. Balcony Deck Floor (Dark Timber Planks)
    const deckGeo = new THREE.PlaneGeometry(12, 5);
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 });
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.rotation.x = -Math.PI / 2;
    deck.position.set(0, 0.005, -12.5);
    balconyGroup.add(deck);

    // Balcony Glass Railing
    const railingGeo = new THREE.BoxGeometry(12, 1.1, 0.06);
    const railing = new THREE.Mesh(railingGeo, glassMat);
    railing.position.set(0, 0.55, -14.9);
    balconyGroup.add(railing);

    const railTop = new THREE.Mesh(
      new THREE.BoxGeometry(12.1, 0.06, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    railTop.position.set(0, 1.12, -14.9);
    balconyGroup.add(railTop);

    // 3. Ultra Panoramic City Skyline Background Cylinder / Curved Backdrop
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load('assets/skyline.jpg', (skyTex) => {
      skyTex.encoding = THREE.sRGBEncoding;
      skyTex.wrapS = THREE.ClampToEdgeWrapping;
      skyTex.wrapT = THREE.ClampToEdgeWrapping;

      const skyGeo = new THREE.CylinderGeometry(28, 28, 20, 48, 1, true, -Math.PI * 0.9, Math.PI * 0.8);
      const skyMat = new THREE.MeshBasicMaterial({
        map: skyTex,
        side: THREE.BackSide,
        depthWrite: false
      });
      const skyCylinder = new THREE.Mesh(skyGeo, skyMat);
      skyCylinder.position.set(0, 4, -10);
      balconyGroup.add(skyCylinder);
    });

    // 4. Balcony Lounge Chairs
    const chairMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.8 });
    [-2.2, 2.2].forEach(x => {
      const chair = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.4, 0.85), chairMat);
      chair.position.set(x, 0.25, -12);
      chair.rotation.y = x > 0 ? -0.4 : 0.4;
      balconyGroup.add(chair);
    });

    // 5. Contact Terminal / Futuristic Pedestal
    const pedestalGeo = new THREE.CylinderGeometry(0.35, 0.45, 0.95, 24);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.2,
      metalness: 0.8
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.set(0, 0.48, -8.2);
    balconyGroup.add(pedestal);

    // Glowing Contact Orb / Envelope Hologram
    const terminalOrbGeo = new THREE.IcosahedronGeometry(0.24, 2);
    const terminalOrbMat = new THREE.MeshStandardMaterial({
      color: 0xec4899,
      emissive: 0xec4899,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.9
    });
    const terminalOrb = new THREE.Mesh(terminalOrbGeo, terminalOrbMat);
    terminalOrb.position.set(0, 1.25, -8.2);

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.35, 0.02, 16, 40),
      new THREE.MeshBasicMaterial({ color: 0xec4899 })
    );
    terminalOrb.add(outerRing);

    terminalOrb.userData = {
      type: 'station',
      id: 'contact',
      title: 'Contact Kunal Choudhary'
    };
    this.interactiveObjects.push(terminalOrb);

    this.animatedObjects.push({
      mesh: terminalOrb,
      baseY: 1.25,
      speed: 1.8,
      update: (time) => {
        terminalOrb.position.y = 1.25 + Math.sin(time * 2.2) * 0.06;
        outerRing.rotation.x = time * 2;
        outerRing.rotation.y = time * 1.5;
      }
    });

    balconyGroup.add(terminalOrb);

    this.scene.add(balconyGroup);
  }

  // --- Ambient Floating Particles ---
  buildAmbientDust() {
    const particleCount = 280;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 26;
      positions[i + 1] = 0.5 + Math.random() * 3.8;
      positions[i + 2] = (Math.random() - 0.5) * 20;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.06,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  // --- Interactive Raycasting & Click Handler ---
  setupInteractivity() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
      this.checkHover();
    });

    window.addEventListener('click', (e) => {
      // Don't trigger if clicking on modal or HUD
      if (e.target.closest('#modal-container') || e.target.closest('#hud-nav') || e.target.closest('#minimap-container')) {
        return;
      }
      this.raycaster.setFromCamera(this.mouse, this.camera);
      const intersects = this.raycaster.intersectObjects(this.interactiveObjects, true);

      if (intersects.length > 0) {
        let hit = intersects[0].object;
        while (hit && !hit.userData.type && hit.parent) {
          hit = hit.parent;
        }
        if (hit && hit.userData.type) {
          window.soundEngine.playClick();
          this.handleInteraction(hit.userData);
        }
      }
    });
  }

  checkHover() {
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.interactiveObjects, true);

    if (intersects.length > 0) {
      let hit = intersects[0].object;
      while (hit && !hit.userData.type && hit.parent) {
        hit = hit.parent;
      }
      if (hit && hit.userData.type) {
        if (this.hoveredObject !== hit) {
          this.hoveredObject = hit;
          document.body.style.cursor = 'pointer';
          window.soundEngine.playHover();
        }
        return;
      }
    }

    if (this.hoveredObject) {
      this.hoveredObject = null;
      document.body.style.cursor = 'default';
    }
  }

  handleInteraction(data) {
    if (data.type === 'station') {
      window.app.openStationModal(data.id);
    } else if (data.type === 'project') {
      window.app.openProjectModal(data.id);
    }
  }

  onWindowResize() {
    this.width = this.container.clientWidth;
    this.height = this.container.clientHeight;
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height);
  }

  render(time) {
    // Update floating animations
    this.animatedObjects.forEach(obj => {
      if (obj.update) obj.update(time);
    });

    // Drift particles subtly
    if (this.particles) {
      const positions = this.particles.geometry.attributes.position.array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] += Math.sin(time + positions[i - 1]) * 0.0015;
      }
      this.particles.geometry.attributes.position.needsUpdate = true;
    }

    this.renderer.render(this.scene, this.camera);
  }
}

window.HouseScene = HouseScene;
