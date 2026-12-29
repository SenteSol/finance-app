import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getLoans } from "../../../redux/actions/loans/actions/loan.actions";
import ContentUI from "../../../components/content-ui";
import ErrorMessage from "../../../components/error-message";
import { getMostValuedCustomers, calculatePopularCurrency, calculateRevenuePerMonth } from "../utils";
import Dashboard from "./dashboard";

const DashboardView = () => {
  const dispatch = useDispatch();
  const { loans, loading, error } = useSelector(state => state.loans);

  useEffect(() => {
    dispatch(getLoans());
  }, []);

  return (
    <ContentUI>
      <ErrorMessage error={error} />
      {loading ? (
        <>Loading</>
      ) : (
        <Dashboard
          clients={getMostValuedCustomers(loans)}
          currency={calculatePopularCurrency(loans)}
          monthlyRevenue={calculateRevenuePerMonth(loans)}
        />
      )}
    </ContentUI>
  );
};

export default DashboardView;
