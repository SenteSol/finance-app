import { useMemo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Link, Stack, Typography } from "@mui/material";
import DueDate from "../../../components/due-date";
import InterestPill from "../../../components/interest-pill";
import Panel from "../../../components/panel";
import { CURRENCY_COLORS, COLORS } from "../../../styles/theme";
import { nextInterest } from "../../../utils/loans";
import { formatMoney } from "../../../utils/money";
import {
  calculatePopularCurrency,
  getLateLoans,
  getMonthLabels,
  getMostValuedCustomers,
  getNextInterest,
  revenueByCurrency,
  summariseLate,
  summariseLoans
} from "../utils";
import RevenueChart from "./revenue-chart";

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

function Revenue({ loans }) {
  const [selectedMonth, setSelectedMonth] = useState(null);
  const series = useMemo(() => revenueByCurrency(loans), [loans]);
  const months = useMemo(getMonthLabels, []);
  const { owed, principal, interest, openLoans, borrowers } = summariseLoans(loans);

  const monthTotal = month => series.reduce((total, { revenue }) => total + revenue[month], 0);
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
        <RevenueChart months={months} series={series} onSelectMonth={setSelectedMonth} />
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

function LateRepayments({ loans }) {
  const late = getLateLoans(loans);
  if (late.length === 0) return null;
  return (
    <Section title="Late repayments">
      <Box sx={{ display: "grid", gap: 3, gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" } }}>
        <Box component="dl" sx={{ m: 0 }}>
          {summariseLate(loans).map(({ label, amount }) => (
            <Figure key={label} label={label} value={formatMoney(amount)} />
          ))}
        </Box>
        <Stack spacing={2}>
          {late.map(loan => (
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
  const upcoming = getNextInterest(loans);
  return (
    <Section title="Next interest">
      {upcoming.length === 0 && <Typography color="text.secondary">No open loans are earning interest.</Typography>}
      <Stack spacing={2}>
        {upcoming.map(loan => (
          <LoanLine key={loan.loanId} loan={loan} detail={`${nextInterest(loan)} at ${loan.rate}`}>
            <InterestPill loan={loan} />
          </LoanLine>
        ))}
      </Stack>
    </Section>
  );
}

function TopClients({ loans }) {
  const clients = getMostValuedCustomers(loans);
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

function CurrencyShares({ loans }) {
  const shares = calculatePopularCurrency(loans);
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

function Dashboard({ loans }) {
  return (
    <Stack spacing={3}>
      <Revenue loans={loans} />
      <LateRepayments loans={loans} />
      <Box
        sx={{
          display: "grid",
          gap: 3,
          alignItems: "start",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "repeat(3, minmax(0, 1fr))" }
        }}
      >
        <UpcomingInterest loans={loans} />
        <TopClients loans={loans} />
        <CurrencyShares loans={loans} />
      </Box>
    </Stack>
  );
}

export default Dashboard;
