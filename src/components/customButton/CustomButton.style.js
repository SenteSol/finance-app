import { styled } from "@mui/material/styles";
import { Button } from "@mui/material";
import { COLORS } from "../../styles/theme";

export const StyledButton = styled(Button)`
  background: ${({ background }) => background || COLORS.WHITE};
  color: ${({ fontcolor }) => fontcolor || COLORS.WHITE};
  &:hover {
    cursor: pointer;
    background: ${({ hoverbackground }) => hoverbackground || COLORS.WHITE};
  }
`;
