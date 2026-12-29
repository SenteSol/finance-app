import React, { useMemo } from "react";
import { useTheme } from "@mui/material/styles";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { CURRENCY_COLORS } from "../../../styles/theme";
import { formatMoney } from "../../../utils/money";

function RevenueChart({ months, series, onSelectMonth }) {
  const { palette, typography } = useTheme();

  const options = useMemo(() => {
    const labels = { style: { color: palette.text.secondary, fontSize: "12px" } };
    return {
      chart: {
        type: "column",
        height: 340,
        backgroundColor: "transparent",
        spacing: [8, 0, 0, 0],
        style: { fontFamily: typography.fontFamily }
      },
      title: { text: undefined },
      credits: { enabled: false },
      accessibility: { enabled: false },
      legend: { itemStyle: { color: palette.text.primary }, itemHoverStyle: { color: palette.text.secondary } },
      xAxis: {
        categories: months.map(month => month.slice(0, 3)),
        lineColor: palette.divider,
        crosshair: { color: palette.action.hover },
        labels
      },
      yAxis: {
        title: { text: undefined },
        gridLineColor: palette.divider,
        gridLineDashStyle: "Dash",
        labels: { ...labels, formatter: ({ value }) => formatMoney(value) }
      },
      tooltip: { enabled: false },
      plotOptions: {
        column: {
          stacking: "normal",
          borderWidth: 0,
          borderRadius: 4,
          pointPadding: 0.04,
          groupPadding: 0.08,
          stickyTracking: true,
          point: { events: { mouseOver: event => onSelectMonth(event.target.index) } },
          events: { mouseOut: () => onSelectMonth(null) }
        }
      },
      series: series.map(({ currency, revenue }) => ({
        name: currency,
        data: revenue,
        color: CURRENCY_COLORS[currency]
      }))
    };
  }, [palette, series, months]);

  return <HighchartsReact highcharts={Highcharts} options={options} />;
}

export default RevenueChart;
