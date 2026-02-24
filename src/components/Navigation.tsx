import { NavLink, Outlet } from "react-router-dom";
import logo from "../assets/logo.png";

export function Navigation() {
  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <div style={styles.imageContainer}>
          <img src={logo} alt="Logo" style={styles.logo} />
        </div>
        <nav style={styles.nav}>
          <NavLink to="/apps-discovery" style={getLinkStyle}>
            Apps Discovery
          </NavLink>
          <NavLink to="/apps-inventory" style={getLinkStyle}>
            Apps Inventory
          </NavLink>
          <NavLink to="/settings" style={getLinkStyle}>
            Settings
          </NavLink>
        </nav>
      </aside>
      <main style={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}

const getLinkStyle = ({ isActive }) => ({
  fontWeight: 500,
  fontSize: "12px",
  textTransform: "uppercase",
  color: "white",
  height: "28px",
  paddingLeft: "10px",
  textDecoration: "none",
  borderLeft: isActive ? "3px solid #B5E600" : " 3px solid transparent",
  display: "flex",
  alignItems: "center",
});

const styles = {
  nav: {
    display: "flex",
    flexDirection: "column",
  },
  sidebar: {
    background: "#393939",
    display: "flex",
    flexDirection: "column",
    minWidth: "180px",
    padding: "25px",
    gap: "10px",
  },

  container: {
    display: "flex",
    height: "100vh",
  },
  logo: {
    maxWidth: "100px",
    height: "auto",
  },
  imageContainer: {
    display: "flex",
  },
  content: {
    background: "#2E2E2E",
    width: "100%",
    padding: "16px",
  },
};
