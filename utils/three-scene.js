// Three.js scene for hero section (updated colors)

function initThreeJSScene() {
    // Check WebGL support
    if (!WebGLRenderingContext) {
        console.warn('WebGL is not supported in this browser');
        return;
    }

    // Three.js main variables
    let scene, camera, renderer, controls;
    let globe, particles;
    
    // Scene initialization
    function init() {
        // Create scene
        scene = new THREE.Scene();
        
        // Create camera
        camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 15;
        
        // Create renderer
        const canvas = document.getElementById('three-canvas');
        renderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true,
            alpha: true 
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setClearColor(0x0D0D0D, 0); // Transparent background
        
        // Add lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xF2D0A7, 1);
        directionalLight.position.set(5, 10, 7);
        scene.add(directionalLight);
        
        const pointLight = new THREE.PointLight(0xBF3604, 1, 100);
        pointLight.position.set(-10, -10, 10);
        scene.add(pointLight);
        
        // Create globe/orb
        createGlobe();
        
        // Create particles around globe
        createParticles();
        
        // Add OrbitControls for rotation
        if (typeof THREE.OrbitControls !== 'undefined') {
            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.enableZoom = false;
            controls.enablePan = false;
            controls.maxPolarAngle = Math.PI;
            controls.minPolarAngle = 0;
            controls.maxAzimuthAngle = Math.PI / 2;
            controls.minAzimuthAngle = -Math.PI / 2;
            controls.autoRotate = true;
            controls.autoRotateSpeed = 0.5;
        }
        
        // Window resize handler
        window.addEventListener('resize', onWindowResize);
        
        // Start animation
        animate();
    }
    
    // Create globe
    function createGlobe() {
        // Sphere geometry
        const geometry = new THREE.SphereGeometry(5, 64, 64);
        
        // Material with texture
        const material = new THREE.MeshPhongMaterial({
            color: 0x4E4D59,
            shininess: 100,
            transparent: true,
            opacity: 0.9,
            wireframe: false
        });
        
        // Create mesh
        globe = new THREE.Mesh(geometry, material);
        scene.add(globe);
        
        // Add inner glow
        const innerGlowGeometry = new THREE.SphereGeometry(4.8, 64, 64);
        const innerGlowMaterial = new THREE.MeshBasicMaterial({
            color: 0xBF3604,
            transparent: true,
            opacity: 0.3,
            side: THREE.BackSide
        });
        const innerGlow = new THREE.Mesh(innerGlowGeometry, innerGlowMaterial);
        globe.add(innerGlow);
        
        // Add wireframe grid
        const wireframeGeometry = new THREE.SphereGeometry(5.1, 32, 32);
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: 0xF2D0A7,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });
        const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
        globe.add(wireframe);
    }
    
    // Create particles around globe
    function createParticles() {
        const particleCount = 500;
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        
        // Particle colors (orange and beige)
        const color1 = new THREE.Color(0xF2D0A7);
        const color2 = new THREE.Color(0xBF3604);
        
        for (let i = 0; i < particleCount; i++) {
            // Random position on sphere
            const radius = 8 + Math.random() * 4;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);
            
            const i3 = i * 3;
            positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i3 + 2] = radius * Math.cos(phi);
            
            // Random color between color1 and color2
            const mixColor = new THREE.Color();
            mixColor.lerpColors(color1, color2, Math.random());
            
            colors[i3] = mixColor.r;
            colors[i3 + 1] = mixColor.g;
            colors[i3 + 2] = mixColor.b;
        }
        
        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const particleMaterial = new THREE.PointsMaterial({
            size: 0.1,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        particleSystem = new THREE.Points(particles, particleMaterial);
        scene.add(particleSystem);
    }
    
    // Animation
    function animate() {
        requestAnimationFrame(animate);
        
        // Globe rotation
        if (globe) {
            globe.rotation.y += 0.001;
        }
        
        // Particle rotation
        if (particleSystem) {
            particleSystem.rotation.y += 0.0005;
        }
        
        // Update controls
        if (controls) {
            controls.update();
        }
        
        // Render scene
        renderer.render(scene, camera);
    }
    
    // Window resize handler
    function onWindowResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    // Start initialization
    init();
}

// Export function for main.js
window.initThreeJSScene = initThreeJSScene;