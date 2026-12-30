import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import LinkButton from "../../components/link-button";
import TablePlaceholder from "../../components/table/table-placeholder";
import { getToday } from "../../features/loans/redux/loan.actions";
import TodayList from "../../features/today/today-list";
import ContentUI from "../../layouts/content-ui";

function TodayView() {
  const dispatch = useDispatch();
  const { today, loading, error } = useSelector(state => state.loans);
  const load = () => dispatch(getToday());

  useEffect(() => {
    load();
  }, []);

  return (
    <ContentUI
      title="Today"
      subtitle={today?.toCollect.length > 0 && `${today.toCollect.join(" and ")} to collect`}
      error={error}
      loading={loading}
      action={<LinkButton to="/loans/add-loan">Add loan</LinkButton>}
    >
      {today && <TodayList today={today} onPaid={load} />}
      {!today && loading && <TablePlaceholder />}
    </ContentUI>
  );
}

export default TodayView;
