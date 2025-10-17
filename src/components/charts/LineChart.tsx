import React from 'react';

interface LineChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
    }[];
  };
  title: string;
}

export const LineChart = ({ data, title }: LineChartProps) => {
  const containerHeight = 300;
  const containerWidth = 500;
  const chartPadding = 50;
  const maxValue = Math.max(...data.datasets[0].data, 1); // Avoid division by zero
  const xScale = (containerWidth - chartPadding * 2) / (data.labels.length - 1);
  const yScale = (containerHeight - chartPadding * 2) / maxValue;

  const points = data.datasets[0].data.map((value, index) => {
    const x = chartPadding + index * xScale;
    const y = containerHeight - chartPadding - value * yScale;
    return `${x},${y}`;
  }).join(' ');
  
  const areaPoints = `${chartPadding},${containerHeight - chartPadding} ${points} ${containerWidth - chartPadding},${containerHeight - chartPadding}`;

  return (
    <div>
      <h4 style={{textAlign: 'center', color: 'var(--text-secondary)'}}>{title}</h4>
      <svg viewBox={`0 0 ${containerWidth} ${containerHeight}`} role="img" aria-label={title}>
        <defs>
            <pattern id="fillerPattern" patternUnits="userSpaceOnUse" width="15" height="15">
                <circle cx="2" cy="2" r="1.5" fill="var(--border-color)" />
            </pattern>
        </defs>
        <rect
            x={chartPadding}
            y={chartPadding}
            width={containerWidth - chartPadding * 2}
            height={containerHeight - chartPadding * 2}
            fill="url(#fillerPattern)"
            opacity="0.5"
        />
         {/* Y-axis lines and labels */}
         {[...Array(5)].map((_, i) => {
          const y = containerHeight - chartPadding - (i * (maxValue / 4)) * yScale;
          const value = Math.round(i * (maxValue / 4));
          return (
            <g key={i}>
              <line x1={chartPadding} y1={y} x2={containerWidth - chartPadding} y2={y} stroke="var(--border-color)" strokeDasharray="2,2" />
              <text x={chartPadding - 10} y={y + 5} textAnchor="end" fontSize="10" fill="var(--text-secondary)">{value}</text>
            </g>
          );
        })}

        {/* X-axis labels */}
        {data.labels.map((label, index) => (
            <text key={label} x={chartPadding + index * xScale} y={containerHeight - chartPadding + 20} textAnchor="middle" fontSize="10" fill="var(--text-primary)">
                {label}
            </text>
        ))}

        <polyline
          fill="none"
          stroke={data.datasets[0].borderColor}
          strokeWidth="2"
          points={points}
        />
        <polygon fill={data.datasets[0].backgroundColor} points={areaPoints} />
      </svg>
    </div>
  );
};
