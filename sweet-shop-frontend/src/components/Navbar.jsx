
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const isLoggedIn = !!localStorage.getItem("token");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/"; // Refresh to home
  };

  const scrollToShop = () => {
    // If we are not on home page, go there first
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 40px",
      backgroundColor: "white",
      boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      fontFamily: "'Poppins', sans-serif"
    }}>
      {/* Logo */}
      <Link to="/" style={{ textDecoration: 'none', display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "24px" }}>🍬</span>
        <span style={{ fontSize: "22px", fontWeight: "bold", fontFamily: "'Playfair Display', serif", color: "#333" }}>
          Sweet Shop
        </span>
      </Link>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        
        <button onClick={scrollToShop} style={{ 
          background: "#f5f5f5", border: "none", padding: "10px 20px", 
          borderRadius: "5px", cursor: "pointer", color: "#595959", fontWeight: "500" 
        }}>
          Browse
        </button>

        {!isLoggedIn ? (
          <>
            <Link to="/login">
              <button style={{ 
                background: "transparent", border: "1px solid #1890ff", color: "#1890ff", 
                padding: "9px 20px", borderRadius: "5px", cursor: "pointer", fontWeight: "600" 
              }}>
                Login
              </button>
            </Link>

            <Link to="/register">
              <button style={{ 
                background: "#1890ff", color: "white", border: "none", 
                padding: "10px 20px", borderRadius: "5px", cursor: "pointer", fontWeight: "600",
                boxShadow: "0 2px 5px rgba(24, 144, 255, 0.3)"
              }}>
                Register
              </button>
            </Link>
          </>
        ) : (
          <button onClick={logout} style={{
            background: "#ff4d4f", color: "white", border: "none", padding: "10px 20px",
            borderRadius: "5px", fontWeight: "600", cursor: "pointer"
          }}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}