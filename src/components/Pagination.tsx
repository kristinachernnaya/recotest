import { useMemo } from "react";

interface PaginationProps {
  totalCount: number;
  pageNumber: number;
  setPageNumber: (e: number) => void;
  pageSize: number;
  setPageSize: (e: number) => void;
}
export function Pagination({
  totalCount,
  setPageNumber,
  setPageSize,
  pageNumber,
  pageSize,
}: PaginationProps) {
  const totalPages = useMemo(
    () => Math.ceil(totalCount / pageSize),
    [totalCount, pageSize],
  );

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handleChangePageSize = (e: number) => {
    setPageSize(e);
    setPageNumber(0);
  };

  return pages.length > 1 ? (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        background: "#393939",
        flex: 1,
      }}
    >
      <div style={{ display: "flex", flex: 1 }}>
        <button
          style={{
            color: "white",
            textDecoration: "underline",
            background: "transparent",
            border: "none",
          }}
          disabled={pageNumber === 0}
          onClick={() => setPageNumber(pageNumber - 1)}
        >
          Back
        </button>
        {pages.map((page) => (
          <button
            style={{
              fontWeight: 500,
              color: page === pageNumber + 1 ? "#B5E600" : "white",
              background: "transparent",
              border: "none",
            }}
            onClick={() => setPageNumber(page - 1)}
          >
            {page}
          </button>
        ))}
        <button
          style={{
            color: "white",
            textDecoration: "underline",
            background: "transparent",
            border: "none",
          }}
          disabled={pageNumber === totalPages}
          onClick={() => setPageNumber(pageNumber + 1)}
        >
          Next
        </button>
      </div>
      {totalCount > 25 ? (
        <select
          style={{ color: "white", background: "transparent" }}
          value={pageSize}
          onChange={(e) => handleChangePageSize(+e.target.value)}
        >
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
      ) : null}
    </div>
  ) : null;
}
