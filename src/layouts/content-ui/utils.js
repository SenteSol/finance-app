export const username = auth => {
  const { firstName, lastName } = auth?.currentUser ?? {};
  return [firstName, lastName].filter(Boolean).join(" ");
};
