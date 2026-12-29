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

test("shows placeholders instead of claiming there is nothing while rows are loading", () => {
  render(<TableList columns={[]} rows={[]} empty="No clients yet" loading />);
  expect(screen.queryByText("No clients yet")).not.toBeInTheDocument();
  expect(screen.getByTestId("table-placeholder")).toBeInTheDocument();
});

describe("search", () => {
  const names = [
    "Acme Hardware Kampala",
    "Namuli Tailors Kampala",
    ...Array.from({ length: 10 }, (_, i) => `Shop ${i}`)
  ];
  const rows = names.map(name => ({ id: name, name, searchText: name }));
  const search = value => fireEvent.change(screen.getByLabelText("Search clients"), { target: { value } });

  beforeEach(() => {
    render(<TableList columns={[{ id: "name", label: "Name" }]} rows={rows} searchLabel="Search clients" />);
  });

  test("keeps the rows that contain every word, in any order or case", () => {
    search(" kampala ACME ");
    expect(screen.getByText("Acme Hardware Kampala")).toBeInTheDocument();
    expect(screen.queryByText("Namuli Tailors Kampala")).toBeNull();
  });

  test("starts from the first page of results", () => {
    fireEvent.click(screen.getByLabelText("Go to next page"));
    search("shop");
    search("");
    expect(screen.getByText("Acme Hardware Kampala")).toBeInTheDocument();
  });

  test("says when nothing matches, and can be cleared", () => {
    search("zebra");
    expect(screen.getByText("Nothing matches “zebra”")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Clear search"));
    expect(screen.getByText("Acme Hardware Kampala")).toBeInTheDocument();
  });
});
