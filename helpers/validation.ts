const LATIN_CITY_PATTERN = /^[a-zA-Z]+(?:[ '-]+[a-zA-Z]+)*$/;
const LATIN_CITY_CHARS_PATTERN = /^[a-zA-Z\s'-]*$/;

export function hasOnlyLatinCharacters(value: string): boolean {
  return LATIN_CITY_CHARS_PATTERN.test(value);
}

export function isValidLatinCityName(value: string): boolean {
  const normalized = value.trim();

  if (!normalized) {
    return false;
  }

  return LATIN_CITY_PATTERN.test(normalized);
}
