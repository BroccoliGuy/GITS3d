import {navLinks} from "../constants";

const NavBar = () => (
  <header>
    <nav>
      <img className='logo' src="/logo.png" alt="Gits logo" />

      <ul>
          {navLinks.map(({ label }) => (
              <li key={label}>
                  <a href={label}>{label}</a>
              </li>
          ))}
      </ul>

      <div className="flex-center gap-3">
        <button>
          <img src="/search.svg" alt="Search" />
        </button>
        <button>
          <img src="/cart.svg" alt="Cart" />
        </button>
      </div>
    </nav>
  </header>
)

export default NavBar
