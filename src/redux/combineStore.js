import { applyMiddleware, compose, createStore } from "redux";
import { thunk } from "redux-thunk";
import rootReducer from "./main.reducer";

// Set by the Redux DevTools browser extension, when it is installed
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ?? compose;

export default createStore(rootReducer, composeEnhancers(applyMiddleware(thunk)));
