import { Skeleton, Stack } from "@mui/material";
import Panel from "../panel";

const ROWS = 5;

function TablePlaceholder() {
  return (
    <Panel sx={{ p: 2 }} data-testid="table-placeholder" aria-hidden>
      <Stack spacing={2}>
        {Array.from({ length: ROWS }, (_, i) => (
          <Skeleton key={i} variant="rounded" height={40} />
        ))}
      </Stack>
    </Panel>
  );
}

export default TablePlaceholder;
