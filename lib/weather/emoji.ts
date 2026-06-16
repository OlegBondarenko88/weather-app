const conditionEmoji: Record<string, string> = {
  sunny: "☀️",
  "mostly sunny": "🌞",
  clear: "🌤️",
  "partly cloudy": "⛅",
  cloudy: "☁️",
  overcast: "🌥️",
  humid: "💧",
  "light rain": "🌧️",
  thunderstorms: "⛈️",
};

export function getConditionEmoji(condition: string): string {
  return conditionEmoji[condition.toLowerCase()] ?? "🌈";
}
