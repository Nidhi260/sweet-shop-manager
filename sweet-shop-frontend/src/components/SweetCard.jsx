// frontend/src/components/SweetCard.jsx
export default function SweetCard({ sweet, onPurchase, onDelete, onEdit, admin }) {
  return (
    <div 
      style={{ 
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        border: "1px solid #f0f0f0"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
      }}
    >
      {/* IMAGE AREA - NOW USING REAL IMAGES */}
      <div style={{ height: "180px", overflow: "hidden", backgroundColor: "#f0f0f0" }}>
        <img 
          src={sweet.image || "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f"} 
          alt={sweet.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f"; }} // Fallback if link breaks
        />
      </div>

      <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "10px" }}>
          <h3 style={{ margin: 0, fontSize: "1.2rem", fontWeight: "600", color: "#2d3436", fontFamily: "'Poppins', sans-serif" }}>{sweet.name}</h3>
          <span style={{ fontWeight: "700", color: "#1890ff", fontSize: "1.1rem" }}>₹{sweet.price}</span>
        </div>
        
        <p style={{ margin: "0 0 15px 0", color: "#636e72", fontSize: "0.9rem" }}>
          Category: <span style={{ backgroundColor: "#f1f2f6", padding: "2px 8px", borderRadius: "10px", fontSize: "0.8rem", color: "#555" }}>{sweet.category}</span>
        </p>
        
        <div style={{ marginTop: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#aaa", marginBottom: "15px" }}>
            <span>In Stock:</span>
            <span style={{ color: sweet.quantity < 5 ? "#ff4d4f" : "#52c41a", fontWeight: "bold" }}>{sweet.quantity} units</span>
          </div>

          <button
            disabled={sweet.quantity === 0}
            onClick={() => onPurchase(sweet._id)}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: sweet.quantity === 0 ? "#b2bec3" : "#1890ff",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: sweet.quantity === 0 ? "not-allowed" : "pointer",
              fontWeight: "600",
              fontSize: "1rem",
              boxShadow: sweet.quantity === 0 ? "none" : "0 4px 10px rgba(24, 144, 255, 0.4)"
            }}
          >
            {sweet.quantity === 0 ? "Sold Out" : "Buy Now"}
          </button>
        </div>
      </div>

      {/* Admin Action Overlay */}
      {admin && (
        <div style={{ 
          padding: "10px", 
          borderTop: "1px solid #eee", 
          display: "flex", 
          gap: "10px", 
          background: "#fafafa" 
        }}>
          <button 
            onClick={() => onEdit(sweet)}
            style={{ flex: 1, padding: "8px", background: "white", color: "#faad14", border: "1px solid #faad14", borderRadius: "6px", cursor: "pointer", fontSize: "0.8rem", fontWeight: "600" }}
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete(sweet._id)}
            style={{ flex: 1, padding: "8px", background: "white", color: "#ff4d4f", border: "1px solid #ff4d4f", borderRadius: "6px", cursor: "pointer", fontSize: "0.8rem", fontWeight: "600" }}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}