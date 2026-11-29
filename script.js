// Ambient 3D particle field (Three.js). The site still works if the CDN is unavailable.
(() => {
  const canvas = document.querySelector('#space');
  if (window.THREE && canvas) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 100);
    camera.position.z = 8;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight);
    const count = 850;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - .5) * 23;
      positions[i * 3 + 1] = (Math.random() - .5) * 15;
      positions[i * 3 + 2] = (Math.random() - .5) * 12;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: 0x91c9ff, size: .018, transparent: true, opacity: .75 });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    let pointerX = 0, pointerY = 0;
    addEventListener('pointermove', e => { pointerX = (e.clientX / innerWidth - .5) * .35; pointerY = (e.clientY / innerHeight - .5) * .25; }, { passive: true });
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function animate() {
      if (!reduced) { particles.rotation.y += .00035; particles.rotation.x += .00012; }
      camera.position.x += (pointerX - camera.position.x) * .018;
      camera.position.y += (-pointerY - camera.position.y) * .018;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    animate();
    addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
  }

  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open'); toggle?.setAttribute('aria-expanded', 'false');
  }));

  // Gentle pointer tilt on larger screens.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 7}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => card.style.transform = '');
    });
  }
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
