import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { ColorModeProvider } from "./components/color-mode";
import store from "./redux/combineStore";
import { restoreSession } from "./utils/session";
import LoginView from "./views/auth/login";
import RegisterView from "./views/auth/registration";
import DashboardView from "./views/dashboard/dashboardView";
import ClientsView from "./views/clients/get-clients-view";
import AddClientView from "./views/clients/add-client-view/add-client-view";
import EditClientView from "./views/clients/edit-client-view";
import LoansView from "./views/loans/get-loans-view";
import AddLoanView from "./views/loans/add-loans-view/add-loan-view";
import EditLoanView from "./views/loans/edit-loan-view";
import RepaymentPlanView from "./views/loans/repayment-plan-view";
import PaymentsView from "./views/payments/get-payments-view";
import TodayView from "./views/today";

restoreSession();

function App() {
  return (
    <Provider store={store}>
      <ColorModeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LoginView />} />
            <Route path="/register" element={<RegisterView />} />
            <Route path="/today" element={<TodayView />} />
            <Route path="/dashboard" element={<DashboardView />} />
            <Route path="/clients" element={<ClientsView />} />
            <Route path="/clients/add-client" element={<AddClientView />} />
            <Route path="/clients/edit-client/:id" element={<EditClientView />} />
            <Route path="/loans" element={<LoansView />} />
            <Route path="/loans/add-loan" element={<AddLoanView />} />
            <Route path="/loans/edit-loan/:id" element={<EditLoanView />} />
            <Route path="/loans/repayment-plan/:id" element={<RepaymentPlanView />} />
            <Route path="/payments/:id" element={<PaymentsView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ColorModeProvider>
    </Provider>
  );
}

export default App;
