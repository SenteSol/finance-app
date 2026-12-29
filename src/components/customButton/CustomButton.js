import React from "react";
import { StyledButton } from "./CustomButton.style";

function CustomButton({ children, ...props }) {
  return <StyledButton {...props}>{children}</StyledButton>;
}

export default CustomButton;
