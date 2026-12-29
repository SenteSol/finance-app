import { IconButton, InputAdornment, TextField } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

function SearchField({ label, value, onChange }) {
  return (
    <TextField
      size="small"
      placeholder={label}
      value={value}
      onChange={event => onChange(event.target.value)}
      sx={{ width: { xs: "100%", sm: 320 }, mb: 2, bgcolor: "background.paper", borderRadius: 1 }}
      inputProps={{ "aria-label": label }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
        endAdornment: value && (
          <InputAdornment position="end">
            <IconButton size="small" edge="end" aria-label="Clear search" onClick={() => onChange("")}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </InputAdornment>
        )
      }}
    />
  );
}

export default SearchField;
