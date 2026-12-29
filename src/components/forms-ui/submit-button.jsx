import { useFormikContext } from "formik";
import { Button, CircularProgress } from "@mui/material";

function SubmitButton({ disabled, children, ...props }) {
  const { isSubmitting } = useFormikContext();
  return (
    <Button
      type="submit"
      variant="contained"
      disabled={disabled || isSubmitting}
      aria-busy={isSubmitting}
      startIcon={isSubmitting && <CircularProgress size={16} color="inherit" aria-hidden />}
      {...props}
    >
      {children}
    </Button>
  );
}

export default SubmitButton;
