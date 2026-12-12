
import {
  Wallet,
  LayoutDashboard,
  Receipt,
  ChartNoAxesCombined,
  X
} from "lucide-react";

function Sidebar({
  activePage,
  setActivePage,
  menuOpen,
  setMenuOpen
}) {
  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Transactions", icon: Receipt },
    { name: "Analytics", icon: ChartNoAxesCombined }
  ];

  const changePage = (page) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  return (
    <>
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Wallet size={24} />
          </div>

          <div>
            <h2>
              Penny<span>Bloom</span>
            </h2>
            <small>Expense Tracker</small>
          </div>

          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            <X />
          </button>
        </div>

        <p className="nav-heading">MENU</p>

        <nav>
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-link ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => changePage(item.name)}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-decoration">♡</div>
          <p>Small savings, big dreams.</p>
          <small>Make every penny count!</small>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}

export default Sidebar;
