import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface ChartCardProps {
  title: string;
  data: number[];
  labels: string[];
  color: string;
  delay?: number;
}

const ChartCard = ({ title, data, labels, color, delay = 0 }: ChartCardProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateCanvas = () => {
      const containerWidth = container.clientWidth;
      const containerHeight = 200;
      
      canvas.width = containerWidth;
      canvas.height = containerHeight;

      const maxValue = Math.max(...data);
      const barWidth = Math.max((canvas.width / data.length) - 10, 20);
      const maxHeight = canvas.height - 40;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      data.forEach((value, index) => {
        const barHeight = (value / maxValue) * maxHeight;
        const x = index * (barWidth + 10) + 5;
        const y = canvas.height - barHeight - 20;

        const gradient = ctx.createLinearGradient(0, y, 0, canvas.height - 20);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, color + '80');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);

        ctx.fillStyle = '#666';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(labels[index], x + barWidth / 2, canvas.height - 5);
      });
    };

    updateCanvas();
    window.addEventListener('resize', updateCanvas);
    return () => window.removeEventListener('resize', updateCanvas);
  }, [data, labels, color]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow"
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <div ref={containerRef} className="w-full">
        <canvas
          ref={canvasRef}
          className="w-full h-48"
        />
      </div>
    </motion.div>
  );
};

export default ChartCard;
