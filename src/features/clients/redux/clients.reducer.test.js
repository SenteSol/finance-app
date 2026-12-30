import clientReducer, { initialState } from "./clients.reducer";
import { clientActionTypes } from "./client.types";
import { client } from "../../../test/fixtures/client";
import { successfulClientEvent, successfulClientsEvent, failedClientEvent } from "../../../test/fixtures/client-events";

describe("events reducer", () => {
  it("Should handle GET_ALL_CLIENTS", () => {
    const action = {
      type: clientActionTypes.GET_ALL_CLIENTS,
      payload: client
    };
    expect(clientReducer(initialState, action)).toEqual(successfulClientsEvent);
  });

  it("Should handle GET_CLIENT", () => {
    const action = {
      type: clientActionTypes.GET_CLIENT,
      payload: client
    };
    expect(clientReducer(initialState, action)).toEqual(successfulClientEvent);
  });

  it("Should handle ADD_A_CLIENT", () => {
    const action = {
      type: clientActionTypes.ADD_A_CLIENT,
      payload: client
    };
    expect(clientReducer(initialState, action)).toEqual(successfulClientEvent);
  });

  it("Should handle FAILED_CLIENT_ERROR", () => {
    const action = {
      type: clientActionTypes.CLIENT_REQUEST_FAILED
    };
    expect(clientReducer(initialState, action)).toEqual(failedClientEvent);
  });
});
