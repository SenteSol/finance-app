import React from "react";
import { Form } from "formik";
import { Button, Stack } from "@mui/material";
import Panel from "../panel";

function FormPanel({ saveLabel, onClose, disabled, children }) {
  return (
    <Panel sx={{ maxWidth: 640, p: { xs: 2.5, sm: 4 } }}>
      <Form noValidate>
        <Stack spacing={2.5}>
          {children}
          <Stack direction="row" spacing={1.5}>
            <Button type="submit" variant="contained" id="save" disabled={disabled}>
              {saveLabel}
            </Button>
            <Button color="inherit" onClick={onClose} id="close">
              Cancel
            </Button>
          </Stack>
        </Stack>
      </Form>
    </Panel>
  );
}

export default FormPanel;
