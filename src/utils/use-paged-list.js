import { useEffect, useState } from "react";
import { instance } from "../config/client";
import { errorFrom } from "../redux/actions/request";

export const PAGE_SIZES = [5, 10, 25, 50, 100];
const DEFAULT_PAGE_SIZE = 10;
const SEARCH_DELAY = 300;

// Loads one page of a list from the API, which also does the searching.
// Pages are counted from zero here, and from one in the API.
export const usePagedList = (url, startFilters = {}) => {
  const [query, setQuery] = useState({ page: 0, limit: DEFAULT_PAGE_SIZE, search: "", filters: startFilters });
  const [result, setResult] = useState({ items: [], total: 0, search: "", filters: {} });
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Waits for a pause in the typing before searching
  useEffect(() => {
    const search = searchText.trim();
    if (search === query.search) return undefined;
    const timer = setTimeout(() => setQuery({ ...query, page: 0, search }), SEARCH_DELAY);
    return () => clearTimeout(timer);
  }, [searchText, query]);

  useEffect(() => {
    let isCurrent = true;
    const { page, limit, search, filters } = query;

    const load = async () => {
      setLoading(true);
      try {
        const { data } = await instance.get(url, { params: { page: page + 1, limit, search, ...filters } });
        if (!isCurrent) return;
        const lastPage = Math.max(0, Math.ceil(data.total / limit) - 1);
        // Rows can disappear, for example after a delete, so stay on a real page
        if (page > lastPage) return void setQuery({ ...query, page: lastPage });
        setResult({ ...data, search, filters });
        setError(null);
      } catch (err) {
        if (isCurrent) setError(errorFrom(err));
      }
      if (isCurrent) setLoading(false);
    };

    load();
    return () => {
      isCurrent = false;
    };
  }, [url, query]);

  // Without a value, the filter is left out of the request
  const setFilter = (name, value) =>
    setQuery(current => ({ ...current, page: 0, filters: { ...current.filters, [name]: value || undefined } }));

  const reload = () => setQuery(current => ({ ...current }));

  // Resolves to whether the item was deleted
  const remove = async itemUrl => {
    try {
      await instance.delete(itemUrl);
    } catch (err) {
      setError(errorFrom(err));
      return false;
    }
    reload();
    return true;
  };

  return {
    ...result,
    page: query.page,
    limit: query.limit,
    setPage: page => setQuery({ ...query, page }),
    setLimit: limit => setQuery({ ...query, limit, page: 0 }),
    searchText,
    setSearchText,
    chosenFilters: query.filters,
    setFilter,
    loading,
    error,
    reload,
    remove
  };
};
