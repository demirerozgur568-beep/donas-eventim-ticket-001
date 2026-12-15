import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Alanis from "./pages/Alanis";
import AlanisIngressos from "./pages/AlanisIngressos";
import Checkout from "./pages/Checkout";
import Pagamento from "./pages/Pagamento";
import Identificacao from "./pages/Identificacao";
import Dados from "./pages/Dados";
import PagamentoFinal from "./pages/PagamentoFinal";
import PagamentoCartao from "./pages/PagamentoCartao";
import Pix from "./pages/Pix";
import MeusPedidos from "./pages/MeusPedidos";
import ScrollToTop from "./components/ScrollToTop";
import VisitTracker from "./components/VisitTracker";
import AuthModal from "./components/AuthModal";
import CartBar from "./components/CartBar";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
// Admin panel
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminEvents from "./pages/admin/AdminEvents";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminReminders from "./pages/admin/AdminReminders";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import { AdminAuthProvider } from "./context/AdminAuthContext";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <AdminAuthProvider>
            <CartProvider>
            <ScrollToTop />
            <VisitTracker />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/event/alanis-morissette" element={<Alanis />} />
              <Route path="/event/alanis-morissette/ingressos" element={<AlanisIngressos />} />

              <Route path="/checkout" element={<Checkout />} />
              <Route path="/pagamento" element={<Pagamento />} />
              <Route path="/identificacao" element={<Identificacao />} />
              <Route path="/dados" element={<Dados />} />
              <Route path="/pagamento-final" element={<PagamentoFinal />} />
              <Route path="/pagamento-cartao" element={<PagamentoCartao />} />
              <Route path="/pix" element={<Pix />} />
              <Route path="/meus-pedidos" element={<MeusPedidos />} />

              {/* Admin panel */}
              <Route path="/donaspainel" element={<AdminLogin />} />
              <Route
                element={
                  <AdminProtectedRoute>
                    <AdminLayout />
                  </AdminProtectedRoute>
                }
              >
                <Route path="/donaspainel/dashboard" element={<AdminDashboard />} />
                <Route path="/donaspainel/pedidos" element={<AdminOrders />} />
                <Route path="/donaspainel/eventos" element={<AdminEvents />} />
                <Route path="/donaspainel/usuarios" element={<AdminUsers />} />
                <Route path="/donaspainel/lembretes" element={<AdminReminders />} />
                <Route path="/donaspainel/config" element={<AdminSettings />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <AuthModal />
            <CartBar />
            </CartProvider>
          </AdminAuthProvider>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
