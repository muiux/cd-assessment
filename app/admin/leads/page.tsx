"use client";

import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";

enum LEAD_STATUS {
  Pending = "Pending",
  Success = "Reached Out",
}

interface Lead {
  name: string;
  status: LEAD_STATUS;
  country: string;
  submittedAt: string;
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState({
    search: "",
    status: "",
  });
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const pageCount = useMemo(
    () => Math.ceil(totalCount / limit),
    [totalCount, limit]
  );

  const searchParamsString = useMemo(() => {
    const params = new URLSearchParams();

    if (!!filter.search) {
      params.set("search", filter.search);
    }
    if (!!filter.status) {
      params.set("status", filter.status);
    }
    if (!!page) {
      params.set("page", String(page));
    }
    if (!!limit) {
      params.set("limit", String(limit));
    }

    return params.toString();
  }, [filter, page, limit]);

  useEffect(() => {
    fetch(`/api/leads?${searchParamsString}`)
      .then((response) => response.json())
      .then(({ data, totalCount }) => {
        console.log({ data });
        setLeads(data);
        setTotalCount(totalCount || 0);
      });
  }, [searchParamsString]);

  const onFilterChange =
    (key: string) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setFilter((filter) => ({ ...filter, [key]: value }));
    };

  const onPageClick = (page: number) => () => {
    setPage(page);
  };

  return (
    <div className="flex flex-col p-6 gap-6 w-full overflow-auto">
      <h2 className="text-3xl font-bold">Leads</h2>
      <div className="flex flex-col gap-2 w-full">
        <div className="flex gap-2 w-fit">
          <input
            type="text"
            className="search-input"
            placeholder="Search"
            value={filter.search}
            onChange={onFilterChange("search")}
          />
          <select
            value={filter.status}
            onChange={onFilterChange("status")}
            required
          >
            <option value="">Status</option>
            {Object.values(LEAD_STATUS).map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Submitted</th>
              <th>Status</th>
              <th>Country</th>
            </tr>
          </thead>
          <tbody>
            {leads.length > 0 ? (
              leads.map((lead, index) => (
                <tr key={index}>
                  <td>{lead.name}</td>
                  <td>{lead.submittedAt}</td>
                  <td>{lead.status}</td>
                  <td>{lead.country}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4}>No Data</td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={4}>
                <div className="flex justify-end">
                  <div className="pagination flex items-center">
                    <button
                      onClick={onPageClick(Math.max(1, page - 1))}
                      disabled={pageCount === 0 || page === 1}
                    >
                      {`<`}
                    </button>
                    {new Array(pageCount).fill(0).map((_, index) => (
                      <button
                        key={index}
                        className={clsx({ active: index + 1 === page })}
                        onClick={onPageClick(index + 1)}
                      >
                        {index + 1}
                      </button>
                    ))}
                    <button
                      onClick={onPageClick(Math.min(pageCount, page + 1))}
                      disabled={pageCount === 0 || page === pageCount}
                    >
                      {`>`}
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
