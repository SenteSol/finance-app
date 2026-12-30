import { useMemo, useState } from "react";
import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import ErrorMessage from "../../../components/error-message";
import { toLoanRow } from "../../../components/loan-row";
import Panel from "../../../components/panel";
import TableList from "../../../components/table";
import { yearColumns } from "../../../constants/views/loans";
import { formatMoney } from "../../../utils/money";
import { usePagedList } from "../../../utils/use-paged-list";
import { countLoans, describeCurrencies, sum } from "../utils";
import CurrencyChart from "./currency-chart";

const totalOf = ({ lent }) => sum(Object.values(lent));

function YearButton({ item, isSelected, onSelect }) {
  const { year, loans } = item;
  return (
    <ButtonBase
      disabled={loans === 0}
      aria-pressed={isSelected}
      onClick={onSelect}
      sx={{
        width: "100%",
        display: "flex",
        gap: 2,
        px: 1.5,
        py: 1.25,
        borderRadius: 1,
        font: "inherit",
        textAlign: "left",
        bgcolor: isSelected ? "action.selected" : "transparent",
        "&:hover, &:focus-visible": { bgcolor: isSelected ? "action.selected" : "action.hover" }
      }}
    >
      <Typography sx={{ fontWeight: 600 }}>{year}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mr: "auto" }}>
        {loans === 0 ? "No loans" : countLoans(loans)}
      </Typography>
      {loans > 0 && <Typography sx={{ fontWeight: 600 }}>{formatMoney(totalOf(item))}</Typography>}
    </ButtonBase>
  );
}

// What was lent each year. Choosing a year shows the loans given out in it.
function LentByYear({ years, onPaid }) {
  const latest = years.findLast(({ loans }) => loans > 0);
  const list = usePagedList("finance/manager/email", { year: String(latest.year) });
  const [hovered, setHovered] = useState(null);
  const labels = useMemo(() => years.map(({ year }) => String(year)), [years]);
  const series = useMemo(
    () => Object.keys(latest.lent).map(currency => ({ currency, values: years.map(({ lent }) => lent[currency]) })),
    [years]
  );
  const chosen = list.chosenFilters.year;
  const chosenIndex = labels.indexOf(chosen);
  const pointedAt = years[hovered];

  const handlePaid = () => {
    list.reload();
    onPaid();
  };

  const choose = index => {
    if (!years[index]?.loans) return;
    // A tap leaves the last bar hovered, which may not be the chosen one
    setHovered(null);
    list.setFilter("year", labels[index]);
  };

  return (
    <Stack spacing={3}>
      <Panel>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(0, 1fr) 300px" } }}>
          <Box sx={{ p: 3, minWidth: 0 }}>
            <Typography component="h2" color="text.secondary">
              {pointedAt ? `Lent in ${pointedAt.year}` : `Lent since ${labels[0]}`}
            </Typography>
            <Typography variant="h2" component="p">
              {formatMoney(pointedAt ? totalOf(pointedAt) : sum(years.map(totalOf)))}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: "1.5em" }}>
              {pointedAt ? describeCurrencies(pointedAt.lent) : countLoans(sum(years.map(({ loans }) => loans)))}
            </Typography>
            <CurrencyChart
              labels={labels}
              series={series}
              selected={chosenIndex}
              onHover={setHovered}
              onSelect={choose}
            />
          </Box>
          <Box
            role="group"
            aria-label="Years"
            sx={{
              p: 1.5,
              maxHeight: 480,
              overflowY: "auto",
              borderColor: "divider",
              borderStyle: "solid",
              borderWidth: { xs: "1px 0 0", lg: "0 0 0 1px" }
            }}
          >
            {years
              .map((item, index) => (
                <YearButton
                  key={item.year}
                  item={item}
                  isSelected={labels[index] === chosen}
                  onSelect={() => choose(index)}
                />
              ))
              .reverse()}
          </Box>
        </Box>
      </Panel>
      <Box>
        <Typography variant="h3" component="h2" aria-live="polite">
          Loans given in {chosen}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {describeCurrencies(years[chosenIndex].lent)}
        </Typography>
        <ErrorMessage error={list.error} />
        <TableList columns={yearColumns} list={list} toRow={loan => toLoanRow(loan, handlePaid)} />
      </Box>
    </Stack>
  );
}

export default LentByYear;
