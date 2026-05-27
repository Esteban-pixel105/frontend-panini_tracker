import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layout
import Navbar from "./components/layout/Navbar";
import ProtectedRoute from "./components/layout/ProtectedRoute";

// Páginas públicas
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

// Páginas de coleccionista
import MiColeccion from "./pages/MiColeccion";
import Intercambios from "./pages/Intercambios";
import Notificaciones from "./pages/Notificaciones";

// Páginas de administrador
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminEquipos from "./pages/admin/AdminEquipos";
import AdminLaminas from "./pages/admin/AdminLaminas";
import AdminUsuarios from "./pages/admin/AdminUsuarios";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-6">
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Rutas para coleccionista */}
          <Route
           path="/mi-coleccion"
           element={
            <ProtectedRoute allowedRoles={["coleccionista"]}>
            <MiColeccion />
            </ProtectedRoute>
          }
          />

          <Route
           path="/mi-coleccion/:equipoNombre"
           element={
            <ProtectedRoute allowedRoles={["coleccionista"]}>
            <MiColeccion />
            </ProtectedRoute>
          }
          />

          <Route
            path="/intercambios"
             element={
            <ProtectedRoute allowedRoles={["coleccionista", "admin"]}>
              <Intercambios />
            </ProtectedRoute>
           }
            />

          <Route
            path="/notificaciones"
            element={
              <ProtectedRoute allowedRoles={["coleccionista"]}>
                <Notificaciones />
              </ProtectedRoute>
            }
          />

          {/* Rutas para administrador */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/equipos"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminEquipos />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/laminas"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminLaminas />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/usuarios"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminUsuarios />
              </ProtectedRoute>
            }
          />

          {/* Redirección opcional */}
          <Route path="/home" element={<Navigate to="/" replace />} />

          {/* Ruta no encontrada */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;