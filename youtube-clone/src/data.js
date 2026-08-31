export const API_KEY = "AIzaSyDCZS8tdgUKPPhwv5YhPe4k0VZ4iXmGXV4";

export const value_converter = (value) => {
  if (value >= 1000000) {
    return Math.round(value / 1000000) + "M";
  } else if (value >= 1000) {
    return Math.round(value / 1000) + "K";
  } else {
    return value;
  }
};
