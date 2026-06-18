export const en_US = {
  navigation: {
    navTitle: 'Weather',
    navTitleYear: '98',
    home: '🏠 Home',
    details: '🌦️ Weather Details',
    favorites: '⭐ Favorites',
  },

  home: {
    title: 'Weather',
    titleYear: '98',
    subtitle: "Pick a city and let's see if you need shades or soup today!",
  },

  citySearchForm: {
    label: '🔍 Where are we checking the vibes?',
    placeholder: 'Try Kyiv, London, Tokyo...',
    button: 'Go! 🚀',
    latinOnlyError: 'Use Latin letters only (A-Z).',
    emptyError: 'City not found',
    searching: 'Searching cities...',
    recentSearches: 'Recent searches',
    loadingHistory: 'Loading recent searches...',
    removeFromHistory: 'Remove from history',
  },

  searching: {
    searchingTitle: '🔍 Searching...',
    loadingMessage: 'Fetching weather data...',
    errorTitle: '⚠️ Error',
    retry: 'Try again 🔄',
  },

  errors: {
    notFound: 'City or weather data not found.',
    apiError: 'Weather service is unavailable. Please try again.',
    networkError: 'Request timed out. Check your connection and try again.',
  },

  locationConfirm: {
    title: '📍 Location check',
    message: 'Is your city {city}?',
    confirm: 'Yes',
    deny: 'No',
    unavailableTitle: '📍 Location unavailable',
    unavailableMessage: "Sorry, we can't determine your location right now.",
    dismiss: 'OK',
  },

  currentWeather: {
    date: 'Date',
    weather: 'Weather',
    feelsLike: 'Feels like',
    humidity: 'Humidity',
    wind: 'Wind',
    addToFavorites: '⭐ Add to favorites',
    inFavorites: '⭐ In favorites',
    savingFavorite: 'Saving...',
  },

  forecast: {
    title: '📅 3-Day Forecast',
  },

  weatherConditions: {
    sunny: 'sunny',
    mostlySunny: 'mostly sunny',
    clear: 'clear',
    partlyCloudy: 'partly cloudy',
    cloudy: 'cloudy',
    overcast: 'overcast',
    fog: 'fog',
    humid: 'humid',
    lightRain: 'light rain',
    rain: 'rain',
    snow: 'snow',
    thunderstorms: 'thunderstorms',
  },

  details: {
    empty: 'No city selected, please select a city on Home to view details.',
    goHome: '🏠 Go to Home',
    title: 'Weather Details',
    statsTitle: '📊 Detailed stats',
    feelsLike: 'Feels like',
    humidity: 'Humidity',
    wind: 'Wind',
    uvIndex: 'UV index',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    loading: 'Loading...',
  },

  recommendations: {
    recommendationsTitle: "🧥 Today's tips",
    wearJacket: 'Wear a warm jacket.',
    wearSunglasses: 'Wear sunglasses.',
    dressLight: 'Light clothing will keep you comfortable.',
    bringUmbrella: 'Take an umbrella.',
    useSunscreen: "UV is high — don't skip sunscreen.",
    stayHydrated: 'Drink plenty of water today.',
    windyOutside: "It's windy — a windbreaker helps.",
    goodForWalk: 'Good day for a walk!',
    avoidEveningOut: 'Avoid outdoor activities in the evening.',
    feelsColder: 'Feels colder than the thermometer says.',
    feelsWarmer: 'Feels warmer than the actual temperature.',
    empty: 'No special tips — enjoy your day!',
  },

  favorites: {
    title: '⭐ Favorites',
    subtitle: 'Quick access to weather for your saved cities.',
    viewDetails: 'View details',
    remove: 'Remove',
    empty: 'No favorites yet. Open a city on Home and tap Add to favorites.',
    goHome: '🏠 Go to Home',
  },
};
