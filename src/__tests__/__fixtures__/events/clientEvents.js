import { client } from "../client";

export const successfulClientsEvent = {
  clients: client,
  client: {},
  error: {},
  delete: false,
  loading: false
};

export const successfulClientEvent = {
  clients: [],
  client,
  error: {},
  delete: false,
  loading: false
};

export const deleteClientEvent = {
  clients: [],
  client: {},
  error: "",
  delete: true,
  loading: false
};

export const failedClientEvent = {
  clients: [],
  client: {},
  error: undefined,
  delete: false,
  loading: false
};
