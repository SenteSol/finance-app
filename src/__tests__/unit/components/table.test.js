import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import TableList from "../../../components/table";

test("shows one page of rows at a time", () => {
  const rows = Array.from({ length: 12 }, (_, i) => ({ id: i, name: `Client ${i + 1}` }));
  render(<TableList tableHeaders={[{ label: "Name" }]} tableBodies={rows} />);
  expect(screen.getByText("Client 10")).toBeInTheDocument();
  expect(screen.queryByText("Client 11")).toBeNull();
  fireEvent.click(screen.getByLabelText("Go to next page"));
  expect(screen.getByText("Client 11")).toBeInTheDocument();
  expect(screen.queryByText("Client 10")).toBeNull();
});
