import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import Icon from "./Icon.jsx";
import styles from "./Layout.module.css";

function temaInitiala() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// NavLink marchează singur pagina curentă
function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

// Semnul JobTracker: un semn de carte (aplicația „marcată” pentru urmărire)
function Logo() {
  return (
    <Link to="/" className={styles.brand} aria-label="JobTracker, pagina principală">
      <svg className={styles.mark} viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" />
        <path d="M11 7h10v18l-5-4-5 4z" />
      </svg>
      <span className={styles.wordmark}>JobTracker</span>
    </Link>
  );
}

// Antetul, navigația și subsolul, scrise o singură dată pentru toate paginile
export default function Layout() {
  const [tema, setTema] = useState(temaInitiala);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleTema() {
    const noua = tema === "dark" ? "light" : "dark";
    setTema(noua);
    document.documentElement.dataset.theme = noua;
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const initiale = user?.nume
    ? user.nume.split(/\s+/).map((c) => c[0]).slice(0, 2).join("").toUpperCase()
    : "";

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <Logo />
          <nav className={styles.nav} data-testid="nav">
            {user && (
              <NavLink to="/" end className={navClass}>
                Aplicații
              </NavLink>
            )}
            <NavLink to="/despre" className={navClass}>
              Despre
            </NavLink>
            {user ? (
              <>
                <span className={styles.user}>
                  <span className={styles.avatar} aria-hidden="true">
                    {initiale}
                  </span>
                  <span className={styles.userName}>{user.nume}</span>
                </span>
                <button className={styles.logout} onClick={handleLogout} data-testid="logout">
                  <Icon name="logout" size={16} />
                  Ieșire
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navClass}>
                  Autentificare
                </NavLink>
                <NavLink to="/register" className={`${styles.link} ${styles.cta}`}>
                  Cont nou
                </NavLink>
              </>
            )}
          </nav>
          <button
            className={styles.theme}
            onClick={handleTema}
            aria-pressed={tema === "dark"}
            title={tema === "dark" ? "Mod luminos" : "Mod întunecat"}
          >
            <Icon name={tema === "dark" ? "sun" : "moon"} size={17} />
            <span className={styles.themeText}>
              {tema === "dark" ? "Mod luminos" : "Mod întunecat"}
            </span>
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <span className={styles.footerBrand}>JobTracker</span>
          <span>Toate aplicațiile tale la joburi, într-un singur loc.</span>
          <span className={styles.footerNote}>Proiect Tehnologii Web, UNSTPB</span>
        </div>
      </footer>
    </div>
  );
}
