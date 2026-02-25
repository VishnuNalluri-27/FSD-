import { useEffect, useRef } from 'react';

export default function CursorTrail() {
    const canvasRef = useRef(null);
    const particles = useRef([]);
    const mouse = useRef({ x: 0, y: 0 });
    const animationRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        // Darker, more saturated tricolor
        const colors = ['#E07010', '#AAAAAA', '#0B6B04'];

        const handleMouseMove = (e) => {
            mouse.current = { x: e.clientX, y: e.clientY };
            for (let i = 0; i < 4; i++) {
                particles.current.push({
                    x: e.clientX + (Math.random() - 0.5) * 12,
                    y: e.clientY + (Math.random() - 0.5) * 12,
                    size: Math.random() * 5 + 3,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    alpha: 1,
                    vx: (Math.random() - 0.5) * 2.5,
                    vy: (Math.random() - 0.5) * 2.5,
                    life: 1,
                    decay: Math.random() * 0.015 + 0.012,
                });
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.current = particles.current.filter(p => p.life > 0);

            particles.current.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.life -= p.decay;
                p.alpha = p.life;
                p.size *= 0.985;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                if (p.color === '#E07010') {
                    ctx.fillStyle = `rgba(224, 112, 16, ${p.alpha})`;
                } else if (p.color === '#0B6B04') {
                    ctx.fillStyle = `rgba(11, 107, 4, ${p.alpha})`;
                } else {
                    ctx.fillStyle = `rgba(160, 160, 160, ${p.alpha * 0.9})`;
                }
                ctx.fill();

                // Stronger glow effect
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
                const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5);
                if (p.color === '#E07010') {
                    gradient.addColorStop(0, `rgba(224, 112, 16, ${p.alpha * 0.45})`);
                } else if (p.color === '#0B6B04') {
                    gradient.addColorStop(0, `rgba(11, 107, 4, ${p.alpha * 0.45})`);
                } else {
                    gradient.addColorStop(0, `rgba(130, 130, 130, ${p.alpha * 0.3})`);
                }
                gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = gradient;
                ctx.fill();
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationRef.current);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-[9999]"
        />
    );
}
