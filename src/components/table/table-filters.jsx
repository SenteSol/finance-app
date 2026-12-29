import { MenuItem, TextField } from "@mui/material";

// One dropdown for each filter, given as `{ name, label, options }`
function TableFilters({ filters, chosen, onChange }) {
  return filters.map(({ name, label, options }) => (
    <TextField
      key={name}
      id={`filter-${name}`}
      select
      size="small"
      label={label}
      value={chosen[name] ?? ""}
      onChange={event => onChange(name, event.target.value)}
      sx={{ minWidth: 150, bgcolor: "background.paper", borderRadius: 1 }}
      SelectProps={{ displayEmpty: true }}
      InputLabelProps={{ shrink: true }}
    >
      <MenuItem value="">All</MenuItem>
      {options.map(option => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  ));
}

export default TableFilters;
