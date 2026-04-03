export const convertToIST = (utcString) => {
  if (!utcString) return "--";
  const date = new Date(utcString);
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(date.getTime() + istOffset);
  return istDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};