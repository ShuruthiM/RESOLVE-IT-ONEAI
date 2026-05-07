import { Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import MyOrders from "./components/MyOrders";
import AdminDashboard from "./components/AdminDashboard";
import ProductBrowsing from "./components/ProductBrowsing";
import AdminAddProduct from "./components/AdminAddProduct";
import AIVerification from "./components/AIVerification";
import FraudDashboard from "./components/FraudDashboard";
import Account from "./components/Account";
import TrackOrder from "./components/TrackOrder";
import ComplaintsPage from "./components/ComplaintsPage";
import AdminDecisionPage from "./components/AdminDecisionPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/track/:id" element={<TrackOrder />} />
      <Route path="/login" element={<Login />} />
      <Route path="/products" element={<ProductBrowsing />} />
      <Route path="/ai-verification" element={<AIVerification/>}/>
      <Route path="/complaints" element={<ComplaintsPage />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/my-orders" element={<MyOrders />} />
      <Route path="/account" element={<Account />} />
      <Route path="/admin/add-product" element={<AdminAddProduct />} />
      <Route path="/admin/fraud-dashboard" element={<FraudDashboard />} />
    </Routes>
  );
}
export default App;
