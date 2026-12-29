import { makeStyles } from "@material-ui/core/styles";

const button = background => ({
  background,
  color: "#fff",
  "&:hover": {
    backgroundColor: background,
    color: "#fff"
  }
});

export const useStyles = makeStyles(() => ({
  form: {
    padding: "80px 100px",
    background: "#fff",
    borderRadius: "5px",
    boxShadow: "0 0px 0 1px rgba(0, 0, 0, 0.2)"
  },
  grid: {
    marginTop: "10px"
  },
  datePicker: {
    width: "100%"
  },
  save: button("#32b8cb"),
  close: button("#B7BCBC")
}));
