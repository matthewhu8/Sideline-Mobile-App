import React from 'react';
import Svg, { Polyline, Polygon, Circle } from 'react-native-svg';
import { colors } from '../theme';

type Props = {
  data: number[];
  width?: number;
  height?: number;
};

// Lightweight cumulative-profit sparkline. Lower values = higher on screen
// because the source data is "distance from top".
export default function Sparkline({ data, width = 170, height = 46 }: Props) {
  if (data.length < 2) return null;

  const maxX = data.length - 1;
  const minV = Math.min(...data);
  const maxV = Math.max(...data);
  const range = maxV - minV || 1;

  const points = data.map((v, i) => {
    const x = (i / maxX) * width;
    const y = ((v - minV) / range) * (height - 6) + 3;
    return [x, y] as const;
  });

  const lineStr = points.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const areaStr = `${lineStr} ${width},${height} 0,${height}`;
  const last = points[points.length - 1];

  return (
    <Svg width={width} height={height}>
      <Polygon points={areaStr} fill={colors.green} fillOpacity={0.1} />
      <Polyline
        points={lineStr}
        fill="none"
        stroke={colors.green}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={last[0]} cy={last[1]} r={3} fill={colors.green} />
    </Svg>
  );
}
