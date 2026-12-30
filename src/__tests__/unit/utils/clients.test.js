import { findSameClient } from "../../../utils/clients";

const acme = { clientId: "1", clientName: "Acme Ltd", clientContactNumber: "+256777123456" };

test.each([
  [{ clientName: " acme ltd " }, acme],
  [{ clientName: "Other", clientContactNumber: "0777 123456" }, acme],
  [{ clientName: "Other", clientContactNumber: "0777 999999" }, undefined],
  [{ clientName: "Other", clientContactNumber: "123456" }, undefined],
  [{ clientName: "", clientContactNumber: "" }, undefined]
])("finds who %j already is", (newClient, expected) => {
  expect(findSameClient([acme], newClient)).toBe(expected);
});
