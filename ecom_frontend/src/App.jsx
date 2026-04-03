import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import AppRoutes from "./routes/AppRoutes";
import { useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

function App() {
  const location = useLocation();
  const { isAdmin } = useAuth();
  const isAdminRoute = isAdmin && location.pathname.startsWith("/admin");

  return (
    <>
      <Navbar />
      <AppRoutes />
      {!isAdminRoute ? <Footer /> : null}
    </>
  );
}

export default App;
