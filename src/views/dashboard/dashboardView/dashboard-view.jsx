import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getLoanSummary } from "../../../redux/actions/loans/actions/loan.actions";
import ContentUI from "../../../components/content-ui";
import EmptyState from "../../../components/empty-state";
import LinkButton from "../../../components/link-button";
import Panel from "../../../components/panel";
import Dashboard from "./dashboard";
import DashboardPlaceholder from "./dashboard-placeholder";

function DashboardView() {
  const dispatch = useDispatch();
  const { summary, loading, error } = useSelector(state => state.loans);

  const load = () => dispatch(getLoanSummary());

  useEffect(() => {
    load();
  }, []);

  return (
    <ContentUI
      title="Dashboard"
      error={error}
      loading={loading}
      action={<LinkButton to="/loans/add-loan">Add loan</LinkButton>}
    >
      {summary?.loans > 0 && <Dashboard summary={summary} onPaid={load} />}
      {!summary && loading && <DashboardPlaceholder />}
      {summary?.loans === 0 && (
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
