export function formatUnixTime(unixTime, timezoneOffsetInSeconds) {
  const date = new Date((unixTime + timezoneOffsetInSeconds) * 1000);

  return date.toUTCString().slice(17, 22);
}

export function getCurrentLocalUnixTime(timezoneOffsetInSeconds) {
  const currentUtcSeconds = Math.floor(Date.now() / 1000);
  return currentUtcSeconds + timezoneOffsetInSeconds;
}

export function isDayTime(currentLocalUnix, sunriseUnix, sunsetUnix) {
  return currentLocalUnix >= sunriseUnix && currentLocalUnix < sunsetUnix;
}
