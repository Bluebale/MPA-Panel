import React from 'react';

interface BarChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string;
    }[];
  };
  title: string;
}

export const BarChart = ({ data, title }: BarChartProps) => {
  const containerHeight = 300;
  const containerWidth = 500;
  const chartPadding = 50;
  const maxValue = Math.max(...data.datasets[0].data, 1); // Avoid division by zero
  const scale = (containerHeight - chartPadding * 2) / maxValue;
  const barWidth = (containerWidth - chartPadding * 2) / data.labels.length * 0.8;
  const barGap = (containerWidth - chartPadding * 2) / data.labels.length * 0.2;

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
          const y = containerHeight - chartPadding - (i * (maxValue / 4)) * scale;
          const value = Math.round(i * (maxValue / 4));
          return (
            <g key={i}>
              <line x1={chartPadding} y1={y} x2={containerWidth - chartPadding} y2={y} stroke="var(--border-color)" strokeDasharray="2,2" />
              <text x={chartPadding - 10} y={y + 5} textAnchor="end" fontSize="10" fill="var(--text-secondary)">{value}</text>
            </g>
          );
        })}

        {/* Bars and X-axis labels */}
        {data.labels.map((label, index) => {
          const barHeight = data.datasets[0].data[index] * scale;
          const x = chartPadding + index * (barWidth + barGap);
          const y = containerHeight - chartPadding - barHeight;
          return (
            <g key={label}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={data.datasets[0].backgroundColor}
                rx="4"
              />
              <text x={x + barWidth / 2} y={containerHeight - chartPadding + 20} textAnchor="middle" fontSize="10" fill="var(--text-primary)">
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
