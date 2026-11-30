const canvas = document.getElementById('petal-canvas');
    const ctx = canvas.getContext('2d');
    let petals = [];

    // Resize canvas to fill the screen
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    class Petal {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 7 + 5; // Random size between 5px and 12px
        this.speedY = Math.random() * 1.5 + 1; // Falling speed
        this.speedX = Math.random() * 2 - 1; // Horizontal drift
        this.angle = Math.random() * Math.PI * 2; // Initial rotation
        this.spin = (Math.random() - 0.5) * 0.08; // Rotation speed
        this.sway = Math.random() * 0.05; // Gentle side-to-side flutter
        this.swayOffset = Math.random() * Math.PI * 2;
        this.opacity = 1;
        this.fadeRate = Math.random() * 0.008 + 0.005;
        // COLORS
        const colors = ['#ffb7c5', '#ffc0cb', '#ff9eb5', '#ffd1dc'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.swayOffset) * 0.8;
        this.swayOffset += this.sway;
        this.angle += this.spin;
        this.opacity -= this.fadeRate;
      }
      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.fillStyle = this.color;
        // Draw a teardrop/petal shape using Bezier curves
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(this.size / 2, -this.size / 2, this.size, this.size / 3, 0, this.size);
        ctx.bezierCurveTo(-this.size, this.size / 3, -this.size / 2, -this.size / 2, 0, 0);
        ctx.fill();
        ctx.restore();
      }
    }
    // Spawn petals on mouse movement (throttled slightly for cleaner density)
    let lastSpawn = 0;
    window.addEventListener('mousemove', (e) => {
      const now = Date.now();
      if (now - lastSpawn > 25) {
        petals.push(new Petal(e.clientX, e.clientY));
        lastSpawn = now;
      }
    });
    // Animation loop
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = petals.length - 1; i >= 0; i--) {
        petals[i].update();
        petals[i].draw();
        // Remove faded or off-screen petals to save memory
        if (petals[i].opacity <= 0 || petals[i].y > canvas.height) {
          petals.splice(i, 1);
        }
      }
      requestAnimationFrame(animate);
    }
    animate();