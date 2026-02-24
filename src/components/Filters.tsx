interface FiltersProps {
  appName: string;
  setAppName: (e: string) => void;
  category: string;
  setCategory: (e: string) => void;
}

export function Filters({
  appName,
  setAppName,
  category,
  setCategory,
}: FiltersProps) {
  return (
    <div
      style={{
        background: "#393939",
        minWidth: "330px",
        padding: "10px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      <div
        style={{
          color: "white",
          fontWeight: 500,
          padding: "14px 16px",
          background: "#B5E60014",
          borderTopLeftRadius: "4px",
          borderTopRightRadius: "4px",
          borderBottom: "1px solid #5B5B5B",
        }}
      >
        Filters
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Name Filter"
          name="appName"
          value={appName}
          onChange={(e) => setAppName(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Category Filter"
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.input}
        />
      </div>
    </div>
  );
}

const styles = {
  input: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "40px",
    background: "#3E3E3E",
    border: "none",
    color: "white",
  },
};
