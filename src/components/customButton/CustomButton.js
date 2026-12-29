import React from "react";
import { StyledButton } from "./CustomButton.style";

const CustomButton = ({ children, ...props }) => <StyledButton {...props}>{children}</StyledButton>;

export default CustomButton;
