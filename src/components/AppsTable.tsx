import { useSelector } from "react-redux";
import { SortIcon } from "../assets/icons/SortIcon";
import { Pagination } from "./Pagination";

interface AppsTableProps {
  sortAsc: boolean;
  toggleSortAsc: () => void;
  pageNumber: number;
  setPageNumber: (e: number) => void;
  pageSize: number;
  setPageSize: (e: number) => void;
}

export function AppsTable({
  sortAsc,
  toggleSortAsc,
  pageNumber,
  setPageNumber,
  pageSize,
  setPageSize,
}: AppsTableProps) {
  const { data, loading, error } = useSelector((state) => state.apps);

  return (
    <div
      style={{
        background: "#393939",
        flex: 1,
        padding: "10px",
        flexDirection: "column",
        display: "flex",
        gap: "10px",
      }}
    >
      <div style={styles.header}>
        <div
          style={{ ...styles.headerItem, ...{ cursor: "pointer" } }}
          onClick={toggleSortAsc}
        >
          <p style={styles.headerText}>Name</p>
          <SortIcon sortDirection={sortAsc ? "up" : "down"} />
        </div>
        <div style={styles.headerItem}>
          <p style={styles.headerText}>Category</p>
        </div>
        <div style={styles.headerItem}>
          <p style={styles.headerText}>Connection</p>
        </div>
      </div>

      {loading && (
        <div
          style={{
            color: "white",
            width: "100%",
            textAlign: "center",
            margin: "30px",
            minHeight: "100%",
          }}
        >
          Loading...
        </div>
      )}
      {error && (
        <div
          style={{
            color: "white",
            width: "100%",
            textAlign: "center",
            margin: "30px",
          }}
        >
          {error}
        </div>
      )}
      {!loading && !error && (
        <>
          <div style={styles.appsList}>
            {data?.appRows.map((app) => (
              <div style={styles.appRow}>
                <div style={styles.appItem}>
                  <p style={styles.appText}>{app.appName}</p>
                </div>
                <div style={styles.appItem}>
                  <p style={styles.appText}>{app.category}</p>
                </div>
                <div style={styles.appItem}>
                  {app.appSources.map((appSource, i) => (
                    <p style={styles.appText}>
                      {appSource}
                      {app.appSources.length > 1 &&
                      i + 1 !== app.appSources.length
                        ? ","
                        : ""}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Pagination
            totalCount={data?.totalCount}
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
            pageSize={pageSize}
            setPageSize={setPageSize}
          />
        </>
      )}
    </div>
  );
}

const styles = {
  header: {
    background: "#B5E60014",
    borderTopLeftRadius: "4px",
    borderTopRightRadius: "4px",
    borderBottom: "1px solid #5B5B5B",
    display: "flex",
  },
  headerItem: {
    padding: "14px 16px",
    color: "white",
    fontWeight: 500,
    flex: 1,
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  headerText: {
    margin: 0,
  },
  appsList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    overflowY: "auto",
  },
  appRow: {
    background: "#3E3E3E",
    display: "flex",
  },
  appItem: {
    padding: "20px 16px",
    color: "white",
    fontWeight: 500,
    flex: 1,
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  appText: {
    margin: 0,
  },
};
