export const columns = [
  { id: "name", label: "Client" },
  { id: "email", label: "Email" },
  { id: "number", label: "Phone" },
  { id: "address", label: "Address" },
  { id: "country", label: "Country" },
  { id: "actions", label: "", align: "right" }
];

export const filters = [
  {
    name: "loans",
    label: "Loans",
    options: [
      { value: "open", label: "With open loans" },
      { value: "none", label: "Without open loans" }
    ]
  }
];

export const CLIENT_NAME_REQUIRED = "Enter the client's name";
export const CLIENT_NUMBER_REQUIRED = "Enter a phone number";
