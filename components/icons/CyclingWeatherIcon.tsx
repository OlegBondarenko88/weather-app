const weatherEmojis = ['☀️', '☁️', '🌧️', '❄️'] as const;

export function CyclingWeatherIcon({ className = '' }: { className?: string }) {
  return (
    <span
      className={`win98-weather-icon-cycle ${className}`.trim()}
      aria-hidden='true'
    >
      {weatherEmojis.map((emoji, index) => (
        <span
          key={emoji}
          className={`win98-weather-icon-frame win98-weather-icon-frame-${
            index + 1
          }`}
        >
          {emoji}
        </span>
      ))}
    </span>
  );
}
