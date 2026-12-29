import { clientActionTypes } from "../actions/clients/actions/client.types";
import { loadingActions } from "../actions/loader/loading.actions";

export const initialState = {
  clients: [],
  client: {},
  error: "",
  delete: false,
  loading: false
};

const clientReducer = (state = initialState, action) => {
  switch (action.type) {
    case loadingActions.LOADING_CLIENTS:
      return { ...state, loading: true };
    case clientActionTypes.GET_ALL_CLIENTS:
      return {
        ...state,
        clients: action.payload,
        client: {},
        error: {},
        loading: false,
        delete: false
      };

    case clientActionTypes.GET_CLIENT:
      return {
        ...state,
        clients: [],
        client: action.payload,
        error: {},
        loading: false,
        delete: false
      };
    case clientActionTypes.ADD_A_CLIENT:
    case clientActionTypes.EDIT_A_CLIENT:
      return {
        ...state,
        clients: [],
        client: action.payload,
        error: {},
        loading: false,
        delete: false
      };
    case clientActionTypes.DELETE_A_CLIENT:
      return {
        ...state,
        loading: false,
        delete: true
      };
    case clientActionTypes.CLIENT_REQUEST_FAILED:
      return {
        ...state,
        clients: [],
        client: {},
        error: action.payload,
        loading: false,
        delete: false
      };
    default:
      return state;
  }
};

export default clientReducer;
