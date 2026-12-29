import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import TableList from "../../../components/table";
import { instance } from "../../../config/client";
import { usePagedList } from "../../../utils/use-paged-list";

const names = ["Acme", ...Array.from({ length: 11 }, (_, i) => `Shop ${i + 2}`)];

// Answers like the API: one page of the names that contain the search
const mockApi = (all = names) =>
  vi.spyOn(instance, "get").mockImplementation(async (url, { params: { page, limit, search } }) => {
    const matches = all.filter(name => name.toLowerCase().includes(search.toLowerCase()));
    const items = matches.slice((page - 1) * limit, page * limit).map(name => ({ name }));
    return { data: { items, total: matches.length } };
  });

function List({ alwaysPaged, filters }) {
  const list = usePagedList("shops");
  return (
    <>
      {list.error && <p>{list.error.message}</p>}
      <button onClick={() => list.remove("shops/1")}>Remove</button>
      <TableList
        columns={[{ id: "name", label: "Name" }]}
        list={list}
        toRow={({ name }) => ({ id: name, name })}
        searchLabel="Search shops"
        empty="No shops yet"
        alwaysPaged={alwaysPaged}
        filters={filters}
      />
    </>
  );
}

const search = value => fireEvent.change(screen.getByLabelText("Search shops"), { target: { value } });

test("asks for one page at a time", async () => {
  const get = mockApi();
  render(<List />);
  expect(await screen.findByText("Acme")).toBeInTheDocument();
  expect(screen.queryByText("Shop 11")).toBeNull();
  fireEvent.click(screen.getByLabelText("Go to next page"));
  expect(await screen.findByText("Shop 11")).toBeInTheDocument();
  expect(screen.queryByText("Acme")).toBeNull();
  expect(get).toHaveBeenLastCalledWith("shops", { params: { page: 2, limit: 10, search: "" } });
});

test("shows placeholders while loading, then explains that there are no rows", async () => {
  mockApi([]);
  render(<List />);
  expect(screen.getByTestId("table-placeholder")).toBeInTheDocument();
  expect(screen.queryByText("No shops yet")).toBeNull();
  expect(await screen.findByText("No shops yet")).toBeInTheDocument();
  expect(screen.queryByLabelText("Search shops")).toBeNull();
});

test("shows the page controls on a short list only when asked to", async () => {
  mockApi(["Acme"]);
  const { unmount } = render(<List />);
  await screen.findByText("Acme");
  expect(screen.queryByText("1–1 of 1")).toBeNull();
  unmount();
  render(<List alwaysPaged />);
  expect(await screen.findByText("1–1 of 1")).toBeInTheDocument();
  expect(screen.getByLabelText("Go to next page")).toBeDisabled();
});

test("lets you choose how many rows to see", async () => {
  const get = mockApi();
  render(<List />);
  await screen.findByText("Shop 10");
  fireEvent.mouseDown(screen.getByRole("combobox"));
  expect(screen.getAllByRole("option").map(({ textContent }) => textContent)).toEqual(["5", "10", "25", "50", "100"]);
  fireEvent.click(screen.getByRole("option", { name: "5" }));
  expect(await screen.findByText("1–5 of 12")).toBeInTheDocument();
  await waitFor(() => expect(screen.queryByText("Shop 6")).toBeNull());
  expect(get).toHaveBeenLastCalledWith("shops", { params: { page: 1, limit: 5, search: "" } });
  fireEvent.click(screen.getByLabelText("Go to next page"));
  expect(await screen.findByText("Shop 6")).toBeInTheDocument();
  expect(screen.getByText("6–10 of 12")).toBeInTheDocument();
});

test("searches from the first page, once typing stops", async () => {
  const get = mockApi();
  render(<List />);
  await screen.findByText("Acme");
  fireEvent.click(screen.getByLabelText("Go to next page"));
  await screen.findByText("Shop 11");
  search("ac");
  search("acme ");
  expect(await screen.findByText("Acme")).toBeInTheDocument();
  expect(get).toHaveBeenCalledTimes(3);
  expect(get).toHaveBeenLastCalledWith("shops", { params: { page: 1, limit: 10, search: "acme" } });
});

describe("filters", () => {
  const filters = [{ name: "size", label: "Size", options: [{ value: "big", label: "Big shops" }] }];
  // The filter can't be reached until a menu that was open has closed
  const choose = async option => {
    fireEvent.mouseDown(await screen.findByRole("combobox", { name: /^Size/ }));
    fireEvent.click(screen.getByRole("option", { name: option }));
  };

  test("asks for matching rows from the first page, and can be reset", async () => {
    const get = mockApi();
    render(<List filters={filters} />);
    await screen.findByText("Acme");
    fireEvent.click(screen.getByLabelText("Go to next page"));
    await screen.findByText("Shop 11");
    await choose("Big shops");
    expect(await screen.findByText("Acme")).toBeInTheDocument();
    expect(get).toHaveBeenLastCalledWith("shops", { params: { page: 1, limit: 10, search: "", size: "big" } });
    await choose("All");
    await waitFor(() => expect(get).toHaveBeenLastCalledWith("shops", { params: { page: 1, limit: 10, search: "" } }));
  });

  test("stay on screen when nothing matches", async () => {
    vi.spyOn(instance, "get").mockImplementation(async (url, { params: { size } }) => ({
      data: size ? { items: [], total: 0 } : { items: [{ name: "Acme" }], total: 1 }
    }));
    render(<List filters={filters} />);
    await screen.findByText("Acme");
    await choose("Big shops");
    expect(await screen.findByText("Nothing matches these filters")).toBeInTheDocument();
    await choose("All");
    expect(await screen.findByText("Acme")).toBeInTheDocument();
  });
});

test("says when nothing matches, and can be cleared", async () => {
  mockApi();
  render(<List />);
  await screen.findByText("Acme");
  search("zebra");
  expect(await screen.findByText("Nothing matches “zebra”")).toBeInTheDocument();
  fireEvent.click(screen.getByLabelText("Clear search"));
  expect(await screen.findByText("Acme")).toBeInTheDocument();
});

test("ignores an answer that arrives after a newer one", async () => {
  const answers = [];
  vi.spyOn(instance, "get").mockImplementation(() => new Promise(resolve => answers.push(resolve)));
  const answer = (index, name) => answers[index]({ data: { items: [{ name }], total: 30 } });
  render(<List />);
  answer(0, "First");
  await screen.findByText("First");
  fireEvent.click(screen.getByLabelText("Go to next page"));
  fireEvent.click(screen.getByLabelText("Go to next page"));
  await waitFor(() => expect(answers).toHaveLength(3));
  answer(2, "Newest");
  await screen.findByText("Newest");
  answer(1, "Late");
  await waitFor(() => expect(screen.queryByText("Late")).toBeNull());
  expect(screen.getByText("Newest")).toBeInTheDocument();
});

test("goes back a page when the last row of the last page is removed", async () => {
  const all = names.slice(0, 11);
  mockApi(all);
  vi.spyOn(instance, "delete").mockImplementation(async () => all.pop());
  render(<List />);
  await screen.findByText("Acme");
  fireEvent.click(screen.getByLabelText("Go to next page"));
  await screen.findByText("Shop 11");
  fireEvent.click(screen.getByText("Remove"));
  expect(await screen.findByText("Acme")).toBeInTheDocument();
});

test("reports a failure and keeps the rows", async () => {
  mockApi();
  vi.spyOn(instance, "delete").mockRejectedValue(new Error("Network Error"));
  render(<List />);
  await screen.findByText("Acme");
  fireEvent.click(screen.getByText("Remove"));
  expect(await screen.findByText(/could not reach the server/i)).toBeInTheDocument();
  expect(screen.getByText("Acme")).toBeInTheDocument();
});
