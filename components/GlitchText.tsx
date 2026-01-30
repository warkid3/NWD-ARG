import React, { useEffect, useState } from 'react';

interface GlitchTextProps {
  text: string;
  as?: React.ElementType;
  className?: string;
  preserveSpace?: boolean;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

export const GlitchText: React.FC<GlitchTextProps> = ({ text, as: Component = 'span', className = '', preserveSpace = true }) => {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    const scramble = () => {
      let iterations = 0;
      interval = setInterval(() => {
        setDisplayText(
          text
            .split('')
            .map((char, index) => {
              if (index < iterations) {
                return text[index];
              }
              if (char === ' ' && preserveSpace) return ' ';
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join('')
        );

        if (iterations >= text.length) {
          clearInterval(interval);
        }

        iterations += 1 / 2; // Speed of decoding
      }, 30);
    };

    scramble();

    // Random occasional glitch
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.95) {
        scramble();
      }
    }, 5000);

    return () => {
      clearInterval(interval);
      clearInterval(glitchInterval);
    };
  }, [text, preserveSpace]);

  return (
    <Component className={className}>
      {displayText}
    </Component>
  );
};