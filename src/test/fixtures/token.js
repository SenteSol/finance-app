export const createToken = (payload, secondsLeft = 3600) => {
  const claims = { ...payload, exp: Math.floor(Date.now() / 1000) + secondsLeft };
  return `Bearer header.${btoa(JSON.stringify(claims))}.signature`;
};
