import { useLocation } from "react-router-dom";
import { ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { whatsAppUrl } from "../whatsapp/whatsapp";

// Names the page, but leaves out ids, which belong to a loan or client
const feedbackUrl = (number, pathname) => {
  const [, page] = pathname.split("/");
  const text = `*$enteSol feedback*\nPage: ${page}\n\n`;
  return whatsAppUrl(number, text);
};

// Opens WhatsApp with a message already started. Only shown when there is a
// number to send it to.
function FeedbackButton({ sx }) {
  const { pathname } = useLocation();
  const number = import.meta.env.REACT_APP_FEEDBACK_WHATSAPP?.replace(/\D/g, "");
  if (!number) return null;
  return (
    <ListItemButton
      component="a"
      href={feedbackUrl(number, pathname)}
      target="_blank"
      rel="noopener noreferrer"
      sx={sx}
    >
      <ListItemIcon>
        <WhatsAppIcon />
      </ListItemIcon>
      <ListItemText primary="Send feedback" />
    </ListItemButton>
  );
}

export default FeedbackButton;
