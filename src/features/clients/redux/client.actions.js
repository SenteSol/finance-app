import { instance } from "../../../lib/api/client";
import { loadingClientsAction } from "../../../redux/loading.actions";
import { request } from "../../../lib/api/request";
import {
  getClientsAction,
  clientActionFailed,
  addClientAction,
  getAClientAction,
  editClientAction
} from "./client.types";

export const getClients = () => dispatch => {
  dispatch(loadingClientsAction());
  return dispatch(request(() => instance.get("client/manager/email"), getClientsAction, clientActionFailed));
};

export const getClient = clientId =>
  request(() => instance.get(`client/${clientId}`), getAClientAction, clientActionFailed);

export const addClient = clientData =>
  request(() => instance.post("client", clientData), addClientAction, clientActionFailed);

export const editClient = (clientData, clientId) =>
  request(
    () => instance.put(`client/${clientId}`, clientData),
    ({ checkExistingClient }) => editClientAction(checkExistingClient),
    clientActionFailed
  );
