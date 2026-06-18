type BrowserCoordinates = {
  latitude: number;
  longitude: number;
};

type PositionRequestOptions = PositionOptions;

function requestPosition(
  options: PositionRequestOptions
): Promise<BrowserCoordinates> {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => reject(error),
      options
    );
  });
}

export function getBrowserCoordinates(): Promise<BrowserCoordinates | null> {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    return Promise.resolve(null);
  }

  const attempts: PositionRequestOptions[] = [
    { enableHighAccuracy: false, maximumAge: 300_000, timeout: 10_000 },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 15_000 },
  ];

  return (async () => {
    for (const options of attempts) {
      try {
        return await requestPosition(options);
      } catch {
        // Retry with the next strategy (e.g. kCLErrorLocationUnknown on macOS).
      }
    }

    return null;
  })();
}
