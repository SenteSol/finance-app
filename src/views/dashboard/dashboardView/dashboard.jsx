import { useMemo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Link, Stack, Typography } from "@mui/material";
import DueDate from "../../../components/due-date";
import InterestPill from "../../../components/interest-pill";
import Panel from "../../../components/panel";
import { CURRENCY_COLORS, COLORS } from "../../../styles/theme";
import { nextInterest } from "../../../utils/loans";
import { formatMoney } from "../../../utils/money";
import { getCurrencyShares, getMonthLabels, lateRangeLabel, sum } from "../utils";
import CurrencyChart from "./currency-chart";
import LentByYear from "./lent-by-year";

function Figure({ label, value, color = "text.secondary" }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, py: 1.25 }}>
      <Typography component="dt" sx={{ color, fontWeight: 500 }}>
        {label}
      </Typography>
      <Typography component="dd" sx={{ m: 0, fontWeight: 600 }}>
        {value}
      </Typography>
    </Box>
  );
}

function Section({ title, children }) {
  return (
    <Panel sx={{ p: 3 }}>
      <Typography variant="h3" component="h2" sx={{ mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Panel>
  );
}

function Bar({ color, width }) {
  return <Box sx={{ height: 10, width: `${width}%`, bgcolor: color }} />;
}

function Revenue({ summary }) {
  const [selectedMonth, setSelectedMonth] = useState(null);
  const { owed, principal, interest, openLoans, borrowers, revenue } = summary;
  const months = useMemo(getMonthLabels, []);
  const labels = useMemo(() => months.map(month => month.slice(0, 3)), [months]);
  const series = useMemo(() => revenue.map(({ currency, revenue: values }) => ({ currency, values })), [revenue]);

  const monthTotal = month => sum(series.map(({ values }) => values[month]));
  const isSelected = selectedMonth !== null;
  const shown = isSelected ? monthTotal(selectedMonth) : months.reduce((total, _, i) => total + monthTotal(i), 0);

  return (
    <Panel sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1fr) 300px" } }}>
      <Box sx={{ p: 3, minWidth: 0 }}>
        <Typography color="text.secondary">
          {isSelected ? `Interest earned in ${months[selectedMonth]}` : "Interest earned in the past 12 months"}
        </Typography>
        <Typography component="p" variant="h2" sx={{ mb: 2 }}>
          {formatMoney(shown)}
        </Typography>
        <CurrencyChart labels={labels} series={series} onHover={setSelectedMonth} />
      </Box>
      <Box
        component="dl"
        sx={{
          m: 0,
          p: 3,
          borderColor: "divider",
          borderStyle: "solid",
          borderWidth: { xs: "1px 0 0", lg: "0 0 0 1px" }
        }}
      >
        <Figure label="Owed to you" value={formatMoney(owed)} color="primary.main" />
        <Figure label="Principal left" value={formatMoney(principal)} color="info.main" />
        <Figure label="Interest, all time" value={formatMoney(interest)} color="secondary.main" />
        <Figure label="Open loans" value={openLoans} />
        <Figure label="Clients borrowing" value={borrowers} />
        {/* The API adds these up, using the same rates */}
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          Shown in dollars, using $1 = UGX 3,500 and €1 = $1.20.
        </Typography>
      </Box>
    </Panel>
  );
}

function LoanLine({ loan, detail, children }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      <Box sx={{ mr: "auto", minWidth: 0 }}>
        <Link
          component={RouterLink}
          to={`/payments/${loan.loanId}`}
          color="inherit"
          underline="hover"
          sx={{ fontWeight: 600 }}
        >
          {loan.client}
        </Link>
        <Typography variant="body2" color="text.secondary">
          {detail}
        </Typography>
      </Box>
      {children}
    </Box>
  );
}

function LateRepayments({ loans, amounts }) {
  if (loans.length === 0) return null;
  return (
    <Section title="Late repayments">
      <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" } }}>
        <Box component="dl" sx={{ m: 0 }}>
          {amounts.map(({ from, to, amount }) => (
            <Figure key={from} label={lateRangeLabel(from, to)} value={formatMoney(amount)} />
          ))}
        </Box>
        <Stack spacing={2}>
          {loans.map(loan => (
            <LoanLine key={loan.loanId} loan={loan} detail={loan.amountLate}>
              <DueDate loan={loan} />
            </LoanLine>
          ))}
        </Stack>
      </Box>
    </Section>
  );
}

function UpcomingInterest({ loans }) {
  return (
    <Section title="Next interest">
      {loans.length === 0 && <Typography color="text.secondary">No open loans are earning interest.</Typography>}
      <Stack spacing={2}>
        {loans.map(loan => (
          <LoanLine key={loan.loanId} loan={loan} detail={`${nextInterest(loan)} at ${loan.rate}`}>
            <InterestPill loan={loan} />
          </LoanLine>
        ))}
      </Stack>
    </Section>
  );
}

function TopClients({ clients }) {
  const highest = clients[0]?.amount;
  return (
    <Section title="Clients who earn you the most">
      {clients.length === 0 && <Typography color="text.secondary">No interest earned yet.</Typography>}
      <Stack spacing={2}>
        {clients.map(({ id, client, amount }) => (
          <Box key={id}>
            <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, mb: 0.75 }}>
              <Typography noWrap>{client}</Typography>
              <Typography sx={{ fontWeight: 600 }}>{formatMoney(amount)}</Typography>
            </Box>
            <Box sx={{ borderRadius: 1, overflow: "hidden" }}>
              <Bar color={COLORS.RED} width={(amount / highest) * 100} />
            </Box>
          </Box>
        ))}
      </Stack>
    </Section>
  );
}

function CurrencyShares({ lent }) {
  const shares = getCurrencyShares(lent);
  return (
    <Section title="Money lent by currency">
      <Box sx={{ display: "flex", borderRadius: 1, overflow: "hidden", mb: 2 }}>
        {shares.map(([currency, share]) => (
          <Bar key={currency} color={CURRENCY_COLORS[currency]} width={share} />
        ))}
      </Box>
      {shares.map(([currency, share]) => (
        <Box key={currency} sx={{ display: "flex", alignItems: "center", gap: 1.25, py: 0.75 }}>
          <Box sx={{ width: 12, height: 12, borderRadius: "4px", bgcolor: CURRENCY_COLORS[currency] }} />
          <Typography sx={{ mr: "auto" }}>{currency}</Typography>
          <Typography sx={{ fontWeight: 600 }}>{share}%</Typography>
        </Box>
      ))}
    </Section>
  );
}

function Dashboard({ summary }) {
  return (
    <Stack spacing={3}>
      <Revenue summary={summary} />
      {summary.lentByYear.length > 0 && <LentByYear years={summary.lentByYear} />}
      <LateRepayments loans={summary.lateLoans} amounts={summary.lateAmounts} />
      <Box
        sx={{
          display: "grid",
          gap: 3,
          alignItems: "start",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "repeat(3, minmax(0, 1fr))" }
        }}
      >
        <UpcomingInterest loans={summary.nextInterest} />
        <TopClients clients={summary.topClients} />
        <CurrencyShares lent={summary.lent} />
      </Box>
    </Stack>
  );
}

export default Dashboard;
