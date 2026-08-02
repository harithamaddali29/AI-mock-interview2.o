import React from 'react';
import { motion } from 'motion/react';

interface WaveformVisualizerProps {
  isActive: boolean;
  barCount?: number;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const WaveformVisualizer: React.FC<WaveformVisualizerProps> = ({
  isActive,
  barCount = 18,
  color = 'bg-blue-600',
  size = 'md'
}) => {
  const heightMap = {
    sm: 'h-6',
    md: 'h-10',
    lg: 'h-16'
  };

  return (
    <div className={`flex items-center justify-center gap-1 ${heightMap[size]} px-2`}>
      {Array.from({ length: barCount }).map((_, i) => {
        // Vary heights naturally
        const randomFactor = (i % 5) * 0.2 + 0.3;
        const animationDelay = (i * 0.08) % 0.6;

        return (
          <motion.div
            key={i}
            className={`w-1 rounded-full ${color}`}
            animate={{
              height: isActive
                ? [`${20 * randomFactor}%`, `${90 * randomFactor + 10}%`, `${30 * randomFactor}%`]
                : '15%'
            }}
            transition={{
              repeat: Infinity,
              duration: 0.6 + (i % 3) * 0.2,
              delay: animationDelay,
              ease: 'easeInOut'
            }}
          />
        );
      })}
    </div>
  );
};
