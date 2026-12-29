import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getLoans } from "../../../redux/actions/loans/actions/loan.actions";
import ContentUI from "../../../components/content-ui";
import EmptyState from "../../../components/empty-state";
import LinkButton from "../../../components/link-button";
import Panel from "../../../components/panel";
import Dashboard from "./dashboard";
import DashboardPlaceholder from "./dashboard-placeholder";

function DashboardView() {
  const dispatch = useDispatch();
  const { loans, loading, error } = useSelector(state => state.loans);

  useEffect(() => {
    dispatch(getLoans());
  }, []);

  return (
    <ContentUI
      title="Dashboard"
      error={error}
      loading={loading}
      action={<LinkButton to="/loans/add-loan">Add loan</LinkButton>}
    >
      {loans.length > 0 && <Dashboard loans={loans} />}
      {loans.length === 0 && loading && <DashboardPlaceholder />}
      {loans.length === 0 && !loading && (
        <Panel>
          <EmptyState title="Nothing to chart yet">
            Add a client, then a loan. Interest and balances show up here.
          </EmptyState>
        </Panel>
      )}
    </ContentUI>
  );
}

export default DashboardView;
