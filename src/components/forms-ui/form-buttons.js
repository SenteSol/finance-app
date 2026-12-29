import React from "react";
import { Button, Grid } from "@material-ui/core";
import { useStyles } from "./formStyles";

const FormButtons = ({ onClose }) => {
  const classes = useStyles();
  return (
    <>
      <Grid item xs={12} sm={6} className={classes.grid}>
        <Button type="submit" fullWidth variant="contained" className={classes.save} id="save">
          <strong>Save</strong>
        </Button>
      </Grid>
      <Grid item xs={12} sm={6} className={classes.grid}>
        <Button fullWidth variant="contained" className={classes.close} onClick={onClose} id="close">
          <strong>Close</strong>
        </Button>
      </Grid>
    </>
  );
};

export default FormButtons;
