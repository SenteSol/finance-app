import { Button } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { toWhatsAppNumber, whatsAppUrl } from "../utils/whatsapp";

// Opens WhatsApp with a message to the client of a loan, ready to send
function WhatsAppButton({ loan, text, children, ...props }) {
  const number = toWhatsAppNumber(loan.clientNumber, loan.clientCountry);
  return (
    <Button
      component="a"
      href={whatsAppUrl(number, text)}
      target="_blank"
      rel="noopener noreferrer"
      startIcon={<WhatsAppIcon />}
      {...props}
    >
      {children}
    </Button>
  );
}

export default WhatsAppButton;
