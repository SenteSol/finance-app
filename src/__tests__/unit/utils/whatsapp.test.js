import { today } from "../../../utils/dates";
import { receiptText, reminderText, toWhatsAppNumber } from "../../../utils/whatsapp";

test.each([
  ["+256 777 123456", "", "256777123456"],
  ["00256777123456", "", "256777123456"],
  ["0777 123-456", "Uganda", "256777123456"],
  ["777123456", "", "256777123456"],
  ["+254 712 345678", "Kenya", "254712345678"],
  ["254712345678", "Kenya", "254712345678"],
  ["0712345678", "Kenya", ""],
  ["12", "", ""],
  [undefined, undefined, ""]
])("turns %s in %s into a WhatsApp number", (number, country, expected) => {
  expect(toWhatsAppNumber(number, country)).toBe(expected);
});

test("reminds a client of what is late, due or coming up", () => {
  const loan = { client: "Acme", totalOwed: "$900.00", amountDue: "$300.00", daysLate: 0, nextDueDate: "2026-01-08" };
  expect(reminderText(loan)).toBe(
    "Hello Acme, a reminder that your payment of $300.00 is due today. You owe $900.00 in total. Thank you."
  );
  expect(reminderText({ ...loan, daysLate: 1 })).toContain("your payment of $300.00 is 1 day late");
  expect(reminderText({ ...loan, amountDue: "$0.00" })).toContain("your next payment is due on 2026-01-08");
});

test("confirms a payment and what is left", () => {
  const payment = { paid: "$300.00", datePaid: today(), amountPending: "$600.00" };
  expect(receiptText({ client: "Acme" }, payment)).toBe(
    "Hello Acme, we received your payment of $300.00 today. You still owe $600.00. Thank you."
  );
  expect(receiptText({ client: "Acme" }, { ...payment, datePaid: "2026-01-02", amountPending: "$0.00" })).toBe(
    "Hello Acme, we received your payment of $300.00 on 2026-01-02. Your loan is now fully paid. Thank you."
  );
});
