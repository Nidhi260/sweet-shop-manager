import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import SweetCard from "../components/SweetCard";
import Navbar from "../components/Navbar";
import { isAdmin } from "../utils/auth";

export default function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  
  // Modal State for "Learn More"
  const [showModal, setShowModal] = useState(false);

  // Admin Form State
  const [showForm, setShowForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState(null);
  const [formData, setFormData] = useState({ name: "", category: "", price: "", quantity: "" });

  const loadSweets = async () => {
    try {
      const res = await api.get("/sweets");
      setSweets(res.data);
    } catch (err) { console.error(err); }
  };
  useEffect(() => { loadSweets(); }, []);

  const purchase = async (id) => {
    // Check login before purchase
    if (!localStorage.getItem("token")) {
        alert("Please login to purchase sweets!");
        window.location.href = "/login";
        return;
    }
    try { await api.post(`/sweets/${id}/purchase`); loadSweets(); alert("Sweet purchased! 🍭"); } 
    catch (err) { alert("Purchase failed"); }
  };

  const deleteSweet = async (id) => {
    if(!window.confirm("Delete this sweet?")) return;
    try { await api.delete(`/sweets/${id}`); loadSweets(); } 
    catch (err) { alert("Delete failed"); }
  };

  const handleEdit = (sweet) => {
    setEditingSweet(sweet);
    setFormData({ name: sweet.name, category: sweet.category, price: sweet.price, quantity: sweet.quantity });
    setShowForm(true);
    document.getElementById('shop-section').scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSweet) await api.put(`/sweets/${editingSweet._id}`, formData);
      else await api.post("/sweets", formData);
      setShowForm(false); setEditingSweet(null); setFormData({ name: "", category: "", price: "", quantity: "" }); loadSweets();
    } catch (err) { alert("Operation failed"); }
  };

  const filteredSweets = sweets.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "All" || s.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });
  const categories = ["All", ...new Set(sweets.map(s => s.category))];

  return (
    <div style={{ backgroundColor: "#fff" }}>
      <Navbar />

      {/* --- POPUP MODAL --- */}
      {showModal && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          backgroundColor: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000
        }}>
          <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "10px", maxWidth: "500px", textAlign: "center", position: "relative" }}>
            <h2 style={{ fontFamily: "Playfair Display", color: "#1890ff" }}>Our Sweet Story</h2>
            <p style={{ lineHeight: "1.6", color: "#555" }}>
              Founded in 2024, Sweet Shop is dedicated to bringing you the finest handmade confections. 
              We source organic sugar, premium cocoa, and fresh fruits to create magic in every bite.
            </p>
            <button onClick={() => setShowModal(false)} style={{
              marginTop: "20px", padding: "10px 25px", background: "#1890ff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer"
            }}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* --- HERO SECTION --- */}
      <div style={{
        position: "relative", height: "500px",
        backgroundImage: "url('https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?q=80&w=2070&auto=format&fit=crop')",
        backgroundSize: "cover", backgroundPosition: "center",
        display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", color: "white"
      }}>
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.5)" }}></div>
        <div style={{ position: "relative", zIndex: 1, maxWidth: "800px", padding: "20px" }}>
          <h1 style={{ fontSize: "3.5rem", marginBottom: "20px" }}>Sweeten Your Day</h1>
          <p style={{ fontSize: "1.2rem", marginBottom: "30px", lineHeight: "1.6" }}>
            Discover our delightful collection of premium candies.
          </p>
          <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
            <button 
              onClick={() => document.getElementById('shop-section').scrollIntoView({ behavior: 'smooth' })}
              style={{ padding: "12px 30px", backgroundColor: "#1890ff", color: "white", border: "none", borderRadius: "5px", fontSize: "1rem", cursor: "pointer" }}>
              Start Shopping
            </button>
            <button 
              onClick={() => setShowModal(true)}
              style={{ padding: "12px 30px", backgroundColor: "transparent", color: "white", border: "2px solid white", borderRadius: "5px", fontSize: "1rem", cursor: "pointer" }}>
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* --- FEATURES SECTION --- */}
      <div style={{ padding: "60px 20px", textAlign: "center", backgroundColor: "#fff" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "10px", color: "#1f1f1f" }}>Why Choose Sweet Shop?</h2>
        <p style={{ color: "#595959", marginBottom: "50px", fontSize: "1.1rem" }}>
          We bring you the finest selection of sweets from around the world
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "50px", maxWidth: "1200px", margin: "40px auto" }}>
          <div style={{ maxWidth: "300px" }}>
             <div style={{ fontSize: "2rem", marginBottom: "10px" }}>🍬</div>
             <h3>Premium Quality</h3>
             <p style={{ color: "#666", lineHeight: "1.6", margin: 0 }}>
                Only the finest ingredients go into our carefully curated selection of sweets.
             </p>
          </div>
          <div style={{ maxWidth: "300px" }}>
             <div style={{ fontSize: "2rem", marginBottom: "10px" }}>🎁</div>
             <h3>Perfect Gifts</h3>
             <p style={{ color: "#666", lineHeight: "1.6", margin: 0 }}>
                Beautiful packaging and gift options for every special occasion.
             </p>
          </div>
          <div style={{ maxWidth: "300px" }}>
             <div style={{ fontSize: "2rem", marginBottom: "10px" }}>⭐</div>
             <h3>Customer Love</h3>
             <p style={{ color: "#666", lineHeight: "1.6", margin: 0 }}>
                Thousands of happy customers and 5-star reviews speak for themselves.
             </p>
          </div>
        </div>
      </div>

      {/* --- SHOP SECTION --- */}
      <div id="shop-section" style={{ padding: "40px 20px", backgroundColor: "#f8f9fa", borderTop: "1px solid #eee" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "30px", flexWrap: "wrap", gap: "20px" }}>
            <h2 style={{ margin: 0 }}>Our Collection</h2>
            <div style={{ display: "flex", gap: "10px" }}>
              <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ padding: "10px" }} />
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} style={{ padding: "10px" }}>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            {isAdmin() && (
              <button onClick={() => { setShowForm(!showForm); setEditingSweet(null); }} style={{ padding: "10px 20px", backgroundColor: "#1890ff", color: "white", border: "none", borderRadius: "4px" }}>
                {showForm ? "Close Manager" : "+ Add Sweet"}
              </button>
            )}
          </div>

          {/* Admin Form */}
          {showForm && (
            <div style={{ backgroundColor: "white", padding: "20px", marginBottom: "30px", borderRadius: "8px" }}>
              <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <input placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                <input placeholder="Category" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required />
                <input type="number" placeholder="Price" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
                <input type="number" placeholder="Qty" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} required />
                <button type="submit">Save</button>
              </form>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "30px" }}>
            {filteredSweets.map(s => (
              <SweetCard key={s._id} sweet={s} onPurchase={purchase} onDelete={deleteSweet} onEdit={handleEdit} admin={isAdmin()} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}