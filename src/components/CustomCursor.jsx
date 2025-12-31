import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorDotRef = useRef(null);
  const cursorOutlineRef = useRef(null);
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [trailPositions, setTrailPositions] = useState([]);
  
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });
  const outlinePos = useRef({ x: 0, y: 0 });
  const trailIdCounter = useRef(0);
  const isMouseInWindow = useRef(true);

  useEffect(() => {
    let animationFrameId;

    // Mouse move handler
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      isMouseInWindow.current = true;
      setIsHidden(false);
      
      // Update trail with unique IDs
      setTrailPositions(prev => {
        trailIdCounter.current += 1;
        const newTrail = [
          { x: e.clientX, y: e.clientY, id: trailIdCounter.current }, 
          ...prev.slice(0, 15)
        ];
        return newTrail;
      });
    };

    // Smooth cursor animation
    const animateCursor = () => {
      if (!isMouseInWindow.current) {
        animationFrameId = requestAnimationFrame(animateCursor);
        return;
      }

      // Smooth follow for main cursor (fast)
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.25;
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.25;

      // Slower follow for outline (smooth lag effect)
      outlinePos.current.x += (mousePos.current.x - outlinePos.current.x) * 0.15;
      outlinePos.current.y += (mousePos.current.y - outlinePos.current.y) * 0.15;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${cursorPos.current.x}px`;
        cursorDotRef.current.style.top = `${cursorPos.current.y}px`;
      }

      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.style.left = `${outlinePos.current.x}px`;
        cursorOutlineRef.current.style.top = `${outlinePos.current.y}px`;
      }

      animationFrameId = requestAnimationFrame(animateCursor);
    };

    // Detect hoverable elements
    const handleMouseEnter = () => {
      setIsPointer(true);
    };

    const handleMouseLeave = () => {
      setIsPointer(false);
    };

    // Hide cursor when leaving window
    const handleMouseLeaveWindow = () => {
      isMouseInWindow.current = false;
      setIsHidden(true);
    };

    const handleMouseEnterWindow = () => {
      isMouseInWindow.current = true;
      setIsHidden(false);
    };

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    // Add hover listeners to interactive elements with observer for dynamic elements
    const updateInteractiveElements = () => {
      const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, [role="button"], .magnetic');
      
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });

      return interactiveElements;
    };

    let interactiveElements = updateInteractiveElements();

    // Re-check for new elements periodically
    const intervalId = setInterval(() => {
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      interactiveElements = updateInteractiveElements();
    }, 2000);

    // Start animation
    animateCursor();

    // Cleanup
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      cancelAnimationFrame(animationFrameId);
      clearInterval(intervalId);
      
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Cursor Trail */}
      {trailPositions.map((pos, index) => (
        <div
          key={pos.id}
          className="fixed pointer-events-none z-[9997] rounded-full"
          style={{
            left: pos.x + 'px',
            top: pos.y + 'px',
            width: Math.max(6 - index * 0.3, 2) + 'px',
            height: Math.max(6 - index * 0.3, 2) + 'px',
            background: `linear-gradient(135deg, rgba(59, 130, 246, ${Math.max(0.7 - index * 0.04, 0)}), rgba(139, 92, 246, ${Math.max(0.5 - index * 0.03, 0)}))`,
            transform: 'translate(-50%, -50%)',
            opacity: isHidden ? 0 : Math.max(1 - index * 0.05, 0),
            transition: 'opacity 0.2s',
            boxShadow: `0 0 ${Math.max(10 - index, 2)}px rgba(59, 130, 246, ${Math.max(0.4 - index * 0.02, 0)})`,
          }}
        />
      ))}

      {/* Main Cursor Dot */}
      <div
        ref={cursorDotRef}
        className="fixed pointer-events-none z-[9999] rounded-full transition-all duration-150"
        style={{
          width: isPointer ? '16px' : '10px',
          height: isPointer ? '16px' : '10px',
          background: isPointer 
            ? 'linear-gradient(135deg, rgb(59, 130, 246), rgb(139, 92, 246))' 
            : 'rgb(0, 0, 0)',
          transform: 'translate(-50%, -50%)',
          boxShadow: isPointer 
            ? '0 0 20px rgba(59, 130, 246, 0.8), inset 0 0 10px rgba(255, 255, 255, 0.3)' 
            : '0 0 10px rgba(0, 0, 0, 0.4)',
          opacity: isHidden ? 0 : 1,
          visibility: isHidden ? 'hidden' : 'visible',
        }}
      >
        {/* Inner glow when hovering */}
        {isPointer && (
          <div
            className="absolute inset-0 rounded-full animate-pulse"
            style={{
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.6) 0%, transparent 70%)',
            }}
          />
        )}
      </div>

      {/* Cursor Outline Ring */}
      <div
        ref={cursorOutlineRef}
        className="fixed pointer-events-none z-[9998] rounded-full transition-all duration-200"
        style={{
          width: isPointer ? '50px' : '40px',
          height: isPointer ? '50px' : '40px',
          border: isPointer 
            ? '2px solid rgba(59, 130, 246, 0.5)' 
            : '1px solid rgba(100, 100, 100, 0.2)',
          transform: 'translate(-50%, -50%)',
          opacity: isHidden ? 0 : 1,
          visibility: isHidden ? 'hidden' : 'visible',
        }}
      >
        {/* Animated ring segments */}
        {isPointer && (
          <>
            <div
              className="absolute inset-0 rounded-full"
              style={{
                border: '2px solid transparent',
                borderTopColor: 'rgba(59, 130, 246, 0.8)',
                animation: 'spin 2s linear infinite',
              }}
            />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                border: '2px solid transparent',
                borderBottomColor: 'rgba(139, 92, 246, 0.8)',
                animation: 'spin 3s linear infinite reverse',
              }}
            />
          </>
        )}
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}
