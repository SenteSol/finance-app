import { useMemo } from "react";
import { useTheme } from "@mui/material/styles";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { CURRENCY_COLORS } from "../../../styles/theme";
import { formatMoney } from "../../../utils/money";

// Stacked columns with one colour per currency. `series` holds the values of each
// currency, one for each label. `onHover` gets an index, or null on leaving.
function CurrencyChart({ labels: categories, series, selected, onHover, onSelect }) {
  const { palette, typography } = useTheme();

  const options = useMemo(() => {
    const labels = { style: { color: palette.text.secondary, fontSize: "12px" } };
    return {
      chart: {
        type: "column",
        height: 340,
        backgroundColor: "transparent",
        spacing: [8, 0, 0, 8],
        style: { fontFamily: typography.fontFamily, cursor: onSelect ? "pointer" : "default" },
        events: { click: ({ xAxis }) => onSelect?.(Math.round(xAxis[0].value)) }
      },
      title: { text: undefined },
      credits: { enabled: false },
      accessibility: { enabled: false },
      legend: { itemStyle: { color: palette.text.primary }, itemHoverStyle: { color: palette.text.secondary } },
      xAxis: {
        categories,
        lineColor: palette.divider,
        crosshair: { color: palette.action.hover },
        plotBands: selected >= 0 ? [{ from: selected - 0.5, to: selected + 0.5, color: palette.action.selected }] : [],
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
          // Keeps currencies apart where their colours meet
          borderWidth: 1,
          borderColor: palette.background.paper,
          borderRadius: 4,
          pointPadding: 0.04,
          groupPadding: 0.08,
          stickyTracking: true,
          point: {
            events: {
              mouseOver: event => onHover(event.target.index),
              click: event => onSelect?.(event.point.index)
            }
          },
          events: { mouseOut: () => onHover(null) }
        }
      },
      series: series.map(({ currency, values }) => ({
        name: currency,
        data: values,
        color: CURRENCY_COLORS[currency]
      }))
    };
  }, [palette, series, categories, selected]);

  return <HighchartsReact highcharts={Highcharts} options={options} />;
}

export default CurrencyChart;
