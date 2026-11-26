import { styles } from "./styles";

// Schematic illustration: never represents real roads or navigation directions.
export function CourseMap({ variant = 0 }: { variant?: number }) {
  const points =
    variant === 1
      ? [
          [105, 155],
          [215, 75],
          [335, 130],
        ]
      : variant === 2
        ? [
            [105, 75],
            [215, 145],
            [340, 95],
          ]
        : [
            [105, 130],
            [220, 70],
            [335, 145],
          ];
  return (
    <div className={styles.map}>
      <svg
        className={styles.mapSvg}
        viewBox="0 0 440 230"
        role="img"
        aria-label="세 장소의 방문 순서를 보여주는 예시 지도"
      >
        <rect width="440" height="230" fill="#edf0f3" />
        <path
          d="M0 185C100 130 120 245 240 193S350 140 440 175V230H0Z"
          fill="#dce8f4"
        />
        <path
          d="M150 0h100l-15 80-65 30-40-40Z M15 80l58-10 30 75-70 20Z M310 20l80 5-5 55-75 15Z"
          fill="#dce8dd"
        />
        <g stroke="white" strokeWidth="9">
          <path d="M-10 30L450 150M-10 100L450 15M0 175L450 80M50-10L120 230M175-10L255 230M300-10L365 230" />
        </g>
        <g stroke="#fff" strokeWidth="3">
          <path d="M0 60L440 185M0 210L440 115M105 0L165 230M235 0L300 230M365 0L425 230" />
        </g>
        <polyline
          points={points.map((point) => point.join(",")).join(" ")}
          stroke="#627cbd"
          strokeWidth="2.5"
          strokeDasharray="6 5"
          fill="none"
        />
        {points.map(([x, y], index) => (
          <g key={index}>
            <circle
              cx={x}
              cy={y}
              r="17"
              fill="#526db5"
              stroke="white"
              strokeWidth="3"
            />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              fill="white"
              fontSize="14"
              fontWeight="600"
            >
              {index + 1}
            </text>
          </g>
        ))}
      </svg>
      <span className={styles.mapCaption}>방문 순서 · 예시 지도</span>
    </div>
  );
}
