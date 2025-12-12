document.addEventListener('DOMContentLoaded', () => {
    const sprite = document.getElementById('cake-scroll-sprite');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!sprite || prefersReducedMotion) {
        return;
    }

    const frameCount = 26;
    const framePath = (index) => `assets/CakeBW1/CakeBW1_${index.toString().padStart(5, '0')}.png`;

        // Preload frames so updates feel smooth while scrolling.
        const preloadedFrames = [];
        for (let i = 0; i < frameCount; i += 1) {
            const img = new Image();
            img.src = framePath(i);
            preloadedFrames.push(img);
        }

        let currentFrame = 0;
        let lastScrollY = window.scrollY;
        let ticking = false;
        let isActive = false;

        const updateFrame = (direction) => {
            if (direction === 'down' && currentFrame < frameCount - 1) {
                currentFrame += 1;
            } else if (direction === 'up' && currentFrame > 0) {
                currentFrame -= 1;
            }

            sprite.src = framePath(currentFrame);
        };

        const onScroll = () => {
            if (!isActive) {
                return;
            }

            const currentY = window.scrollY;
            const direction = currentY > lastScrollY ? 'down' : 'up';

            if (currentY === lastScrollY) {
                return;
            }

            lastScrollY = currentY;

            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(() => {
                    updateFrame(direction);
                    ticking = false;
                });
            }
        };

        document.addEventListener('scroll', onScroll, { passive: true });

        const section = document.querySelector('.scroll-animation-section');
        if (section) {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        isActive = entry.isIntersecting;
                    });
                },
                { threshold: 0.2 }
            );

        observer.observe(section);
    } else {
        isActive = true;
    }

    // Chocolate cake scroll animation in cakes section
    const chocolateSprite = document.getElementById('chocolate-cake-sprite');
    const chocolateWrapper = document.querySelector('.cakes-scroll-animation');

    if (chocolateSprite && chocolateWrapper && !prefersReducedMotion) {
        const chocolateFrameCount = 51;
        const chocolateFramePath = (index) => `assets/ChocolateCake1/ChocolateCake1_${index.toString().padStart(5, '0')}.png`;

        // Preload frames for smoother swapping
        const chocolatePreloaded = [];
        for (let i = 0; i < chocolateFrameCount; i += 1) {
            const img = new Image();
            img.src = chocolateFramePath(i);
            chocolatePreloaded.push(img);
        }

        let chocolateCurrentFrame = 0;
        let chocolateLastScrollY = window.scrollY;
        let chocolateTicking = false;
        let chocolateIsActive = false;

        const updateChocolateFrame = (direction) => {
            if (direction === 'down' && chocolateCurrentFrame < chocolateFrameCount - 1) {
                chocolateCurrentFrame += 1;
            } else if (direction === 'up' && chocolateCurrentFrame > 0) {
                chocolateCurrentFrame -= 1;
            }

            chocolateSprite.src = chocolateFramePath(chocolateCurrentFrame);
        };

        const onChocolateScroll = () => {
            if (!chocolateIsActive) {
                return;
            }

            const currentY = window.scrollY;
            if (currentY === chocolateLastScrollY) {
                return;
            }

            const direction = currentY > chocolateLastScrollY ? 'down' : 'up';
            chocolateLastScrollY = currentY;

            if (!chocolateTicking) {
                chocolateTicking = true;
                window.requestAnimationFrame(() => {
                    updateChocolateFrame(direction);
                    chocolateTicking = false;
                });
            }
        };

        const chocolateObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    chocolateIsActive = entry.isIntersecting;
                });
            },
            { threshold: 0.25 }
        );

        chocolateObserver.observe(chocolateWrapper);
        document.addEventListener('scroll', onChocolateScroll, { passive: true });
    }

    // Hero Mascot 2 hover animation - animates when user hovers over the image
    const heroMascot2Sprite = document.getElementById('hero-mascot-2-sprite');
    const heroMascot2Container = document.querySelector('.hero-mascot-2-scroll');
    if (heroMascot2Sprite && heroMascot2Container && !prefersReducedMotion) {
        const mascot2FrameCount = 200;
        const mascot2FramePath = (index) => `assets/Mascot 2/Mascot 2_${index.toString().padStart(5, '0')}.png`;
        
        // Animation speed: frames per second
        const fps = 30;
        const frameInterval = 1000 / fps;

        // Preload mascot 2 frames (preload in batches to avoid overwhelming the browser)
        const mascot2PreloadedFrames = [];
        const preloadBatch = (startIndex, endIndex) => {
            for (let i = startIndex; i <= endIndex && i < mascot2FrameCount; i += 1) {
                const img = new Image();
                img.src = mascot2FramePath(i);
                mascot2PreloadedFrames.push(img);
            }
        };
        
        // Preload first 50 frames immediately, then load rest progressively
        preloadBatch(0, 49);
        setTimeout(() => preloadBatch(50, 99), 100);
        setTimeout(() => preloadBatch(100, 149), 200);
        setTimeout(() => preloadBatch(150, 199), 300);

        let mascot2CurrentFrame = 0;
        let mascot2AnimationId = null;
        let mascot2LastFrameTime = 0;

        const updateMascot2Frame = (timestamp) => {
            if (!mascot2LastFrameTime) {
                mascot2LastFrameTime = timestamp;
            }

            const elapsed = timestamp - mascot2LastFrameTime;

            if (elapsed >= frameInterval) {
                // Loop continuously - when reaching the end, wrap back to 0
                mascot2CurrentFrame = (mascot2CurrentFrame + 1) % mascot2FrameCount;
                heroMascot2Sprite.src = mascot2FramePath(mascot2CurrentFrame);
                mascot2LastFrameTime = timestamp;
            }

            // Continue animation loop - request next frame
            if (mascot2AnimationId !== null) {
                mascot2AnimationId = requestAnimationFrame(updateMascot2Frame);
            }
        };

        const startMascot2Animation = () => {
            if (mascot2AnimationId === null) {
                mascot2CurrentFrame = 0;
                mascot2LastFrameTime = 0;
                mascot2AnimationId = requestAnimationFrame(updateMascot2Frame);
            }
        };

        const stopMascot2Animation = () => {
            if (mascot2AnimationId !== null) {
                cancelAnimationFrame(mascot2AnimationId);
                mascot2AnimationId = null;
                // Reset to first frame
                mascot2CurrentFrame = 0;
                heroMascot2Sprite.src = mascot2FramePath(0);
            }
        };

        // Add hover event listeners
        heroMascot2Container.addEventListener('mouseenter', startMascot2Animation);
        heroMascot2Container.addEventListener('mouseleave', stopMascot2Animation);
        
        // Also allow hovering directly on the image
        heroMascot2Sprite.addEventListener('mouseenter', startMascot2Animation);
        heroMascot2Sprite.addEventListener('mouseleave', stopMascot2Animation);
    }

    // Scroll-scrubbed baking tools PNG animation
    const bakingSprite = document.getElementById('baking-tools-sprite');
    const bakingStrip = document.querySelector('.baking-tools-strip');

    if (bakingSprite && bakingStrip && !prefersReducedMotion) {
        const frameCount = 51;
        const framePath = (index) => `assets/BakingTools1/BakingTools1_${index.toString().padStart(5, '0')}.png`;

        // Preload frames
        const preloaded = [];
        for (let i = 0; i < frameCount; i += 1) {
            const img = new Image();
            img.src = framePath(i);
            preloaded.push(img);
        }

        let currentFrame = 0;
        let ticking = false;
        let isInView = false;

        const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

        const updateFrameByScroll = () => {
            ticking = false;
            if (!isInView) return;

            const rect = bakingStrip.getBoundingClientRect();
            const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
            const totalSpan = rect.height + viewportHeight;
            if (totalSpan <= 0) return;

            const progress = clamp((viewportHeight - rect.top) / totalSpan, 0, 1);
            const targetFrame = Math.floor(progress * (frameCount - 1));
            if (targetFrame !== currentFrame) {
                currentFrame = targetFrame;
                bakingSprite.src = framePath(currentFrame);
            }
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateFrameByScroll);
            }
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    isInView = entry.isIntersecting;
                    if (isInView) {
                        updateFrameByScroll();
                    }
                });
            },
            { threshold: 0 }
        );

        observer.observe(bakingStrip);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
    }
});

