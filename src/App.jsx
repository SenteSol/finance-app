import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { ColorModeProvider } from "./theme/color-mode";
import store from "./redux/combineStore";
import { restoreSession } from "./features/auth/session/session";
import LoginView from "./pages/auth/login";
import RegisterView from "./pages/auth/registration";
import DashboardView from "./pages/dashboard";
import ClientsView from "./pages/clients/get-clients-view";
import AddClientView from "./pages/clients/add-client-view/add-client-view";
import EditClientView from "./pages/clients/edit-client-view";
import LoansView from "./pages/loans/get-loans-view";
import AddLoanView from "./pages/loans/add-loans-view/add-loan-view";
import EditLoanView from "./pages/loans/edit-loan-view";
import RepaymentPlanView from "./pages/loans/repayment-plan-view";
import PaymentsView from "./pages/payments";
import TodayView from "./pages/today";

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
