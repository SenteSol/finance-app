import { Skeleton, Stack } from "@mui/material";
import Panel from "../../../components/panel";

function DashboardPlaceholder() {
  return (
    <Panel sx={{ p: 3 }} data-testid="dashboard-placeholder" aria-hidden>
      <Stack spacing={2}>
        <Skeleton variant="rounded" width={240} height={24} />
        <Skeleton variant="rounded" width={140} height={36} />
        <Skeleton variant="rounded" height={320} />
      </Stack>
    </Panel>
  );
}

export default DashboardPlaceholder;
