import { client } from "../client";

export const successfulClientsEvent = {
  clients: client,
  client: {},
  error: {},
  loading: false
};

export const successfulClientEvent = {
  clients: [],
  client,
  error: {},
  loading: false
};

export const failedClientEvent = {
  clients: [],
  client: {},
  error: undefined,
  loading: false
};
