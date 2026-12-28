import type { User } from "../types";

type Props = {
user: User | null;
cartCount: number;
loginTime: string;
onLogin: () => void;
onRegister: () => void;
onLogout: () => void;
goHome: () => void;
goMenu: () => void;
goPromotion: () => void;
goCart: () => void;
goHistory: () => void;
goProfile: () => void;
};

function Navbar({
user,
cartCount,
loginTime,
onLogin,
onRegister,
onLogout,
goHome,
goMenu,
goPromotion,
goCart,
goHistory,
goProfile,
}: Props) {
return (
<nav>
<h2>🍽 My Restaurant</h2>

  {!user && (
    <div className="auth-buttons">
      <button onClick={onLogin}>
        Login
      </button>

      <button onClick={onRegister}>
        Register
      </button>
    </div>
  )}

  {user && (
    <>
      <div className="nav-links">
        <button onClick={goHome}>
          Home
        </button>

        <button onClick={goMenu}>
          Menu
        </button>

        <button onClick={goPromotion}>
          Promotion
        </button>

        <button
          onClick={goCart}
          className="cart-nav-button"
        >
          <span>Cart 🛒</span>

          <span className="cart-count">
            {cartCount}
          </span>
        </button>

        <button onClick={goHistory}>
          History 📋
        </button>

        <button onClick={goProfile}>
          Profile 👤
        </button>
      </div>

      <div className="auth-buttons">
        <span className="user-name">
          Hi, {user.name}
        </span>

        <span>
          🕐 Login: {loginTime}
        </span>

        <button onClick={onLogout}>
          Logout
        </button>
      </div>
    </>
  )}
</nav>


);
}

export default Navbar;