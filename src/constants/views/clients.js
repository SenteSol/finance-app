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
export const ADDRESS_REQUIRED = "Enter an address";
export const CITY_REQUIRED = "Enter a city";
export const COUNTRY_REQUIRED = "Enter a country";
export const CLIENT_EMAIL_REQUIRED = "Enter an email address";
export const CLIENT_NUMBER_REQUIRED = "Enter a phone number";
