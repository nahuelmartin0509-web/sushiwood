import React, { useRef, useEffect, useState } from 'react';

const CanvasSequence = () => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  
  useEffect(() => {
    const loadedImages = [];
    let loadedCount = 0;
    
    for (let i = 1; i <= 40; i++) {
        const img = new Image();
        const frameNumber = String(i).padStart(3, '0');
        img.src = `/assets/frames/ezgif-frame-${frameNumber}.png`;
        img.onload = () => {
            loadedCount++;
            if (loadedCount === 40) {
                setImages(loadedImages);
                drawFrame(loadedImages[0]);
            }
        };
        loadedImages.push(img);
    }
  }, []);

  const drawFrame = (img) => {
    if (!canvasRef.current || !img) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    
    if (canvas.width !== img.width) {
        canvas.width = img.width || 1920;
        canvas.height = img.height || 1080;
    }
    
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  };

  useEffect(() => {
    if (images.length === 0) return;

    let ticking = false;

    const handleScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                // The animation will complete across 2 viewport heights of scroll
                const maxScroll = window.innerHeight * 2;
                let scrollFraction = window.scrollY / maxScroll;
                
                scrollFraction = Math.max(0, Math.min(1, scrollFraction));
                
                const frameIndex = Math.min(39, Math.floor(scrollFraction * 40));
                
                drawFrame(images[frameIndex]);
                ticking = false;
            });
            ticking = true;
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [images]);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block'
      }} 
    />
  );
};

export default CanvasSequence;
