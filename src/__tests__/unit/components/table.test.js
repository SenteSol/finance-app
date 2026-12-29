import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import TableList from "../../../components/table";

test("shows one page of rows at a time", () => {
  const rows = Array.from({ length: 12 }, (_, i) => ({ id: i, name: `Client ${i + 1}` }));
  render(<TableList columns={[{ id: "name", label: "Name" }]} rows={rows} />);
  expect(screen.getByText("Client 10")).toBeInTheDocument();
  expect(screen.queryByText("Client 11")).toBeNull();
  fireEvent.click(screen.getByLabelText("Go to next page"));
  expect(screen.getByText("Client 11")).toBeInTheDocument();
  expect(screen.queryByText("Client 10")).toBeNull();
});

test("explains what to do when there are no rows", () => {
  render(<TableList columns={[]} rows={[]} empty="No clients yet" />);
  expect(screen.getByText("No clients yet")).toBeInTheDocument();
});

test("does not claim there is nothing while rows are loading", () => {
  render(<TableList columns={[]} rows={[]} empty="No clients yet" loading />);
  expect(screen.queryByText("No clients yet")).not.toBeInTheDocument();
});
