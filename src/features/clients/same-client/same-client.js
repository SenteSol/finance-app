// Numbers can be written in many ways, but end in the same nine digits
const lastDigits = (number = "") => number.replace(/\D/g, "").slice(-9);

const simplify = (name = "") => name.trim().toLowerCase();

// An existing client who has the name or phone number of a new one
export const findSameClient = (clients, { clientName, clientContactNumber }) => {
  const name = simplify(clientName);
  const number = lastDigits(clientContactNumber);
  return clients.find(
    client =>
      (name && simplify(client.clientName) === name) ||
      (number.length === 9 && lastDigits(client.clientContactNumber) === number)
  );
};
