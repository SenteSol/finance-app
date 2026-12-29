import React, { useEffect } from "react";
import { useHistory } from "react-router";
import { useSelector } from "react-redux";
import { CssBaseline, Typography, Container, Grid } from "@material-ui/core";
import Logo from "../../components/logo";
import ErrorMessage from "../../components/error-message";
import { useStyles } from "./authStyles";

const AuthLayout = ({ title, message, children }) => {
  const history = useHistory();
  const classes = useStyles();
  const authState = useSelector(state => state?.authentication);

  useEffect(() => {
    if (authState?.isAuthenticated) {
      history.push("/dashboard");
    }
  }, [authState]);

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <div className={classes.paper}>
        <Grid container justifyContent="flex-start">
          <Typography component="h1" variant="h3">
            <Logo size="big" />
          </Typography>
        </Grid>
        <Grid container justifyContent="flex-start">
          <Typography component="h1" variant="h5" className={classes.authTitle}>
            {title}
          </Typography>
        </Grid>
        <Grid container justifyContent="flex-start">
          <Typography component="h3" variant="h6" className={classes.authMessage}>
            {message}
          </Typography>
        </Grid>
        <ErrorMessage error={authState?.error} />
        {children}
      </div>
    </Container>
  );
};

export default AuthLayout;
