import { jwtDecode } from "jwt-decode"; // You might need: npm install jwt-decode

export const isAdmin = () => {
  const token = localStorage.getItem("token");
  if (!token) return false;
  try {
    const decoded = jwtDecode(token);
    // Adjust 'role' based on how you named it in your backend JWT
    return decoded.role === 'admin'; 
  } catch (e) {
    return false;
  }
};