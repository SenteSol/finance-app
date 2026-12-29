import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { ColorModeProvider } from "./components/color-mode";
import store from "./redux/combineStore";
import Authentication from "./pages/auth";
import { restoreSession } from "./utils/session";
import Dashboard from "./pages/dashboard";
import Loans from "./pages/loans";
import Payments from "./pages/payments";
import Clients from "./pages/clients";

restoreSession();

function App() {
  return (
    <Provider store={store}>
      <ColorModeProvider>
        <Router>
          <Switch>
            <Route path="/dashboard" component={Dashboard} />
            <Route path="/clients" component={Clients} />
            <Route path="/loans" component={Loans} />
            <Route path="/payments" component={Payments} />
            <Route path="/" component={Authentication} />
          </Switch>
        </Router>
      </ColorModeProvider>
    </Provider>
  );
}

export default App;
