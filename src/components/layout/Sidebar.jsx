import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Sidebar() {
  const { user, isAuthenticated } = useAuth();

  const role = user?.rol || user?.role;

  const linkClass = ({ isActive }) =>
    isActive
      ? "block rounded-lg bg-blue-600 px-4 py-2 font-medium text-white"
      : "block rounded-lg px-4 py-2 font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600";

  if (!isAuthenticated) {
    return null;
  }

  return (
    <aside className="hidden min-h-screen w-64 border-r bg-white p-4 shadow-sm lg:block">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-800">Menú</h2>
        <p className="text-sm text-gray-500">
          Rol: {role === "administrador" ? "Administrador" : "Coleccionista"}
        </p>
      </div>

      <nav className="space-y-2">
        <NavLink to="/" className={linkClass}>
          Inicio
        </NavLink>

        
        {role === "coleccionista" && (
          <>
            <NavLink to="/mi-coleccion" className={linkClass}>
              Mi colección
            </NavLink>

            <NavLink to="/intercambios" className={linkClass}>
              Intercambios
            </NavLink>

            <NavLink to="/notificaciones" className={linkClass}>
              Notificaciones
            </NavLink>
          </>
        )}

        {role === "administrador" && (
          <>
            <NavLink to="/admin" className={linkClass}>
              Panel administrador
            </NavLink>

            <NavLink to="/admin/equipos" className={linkClass}>
              Gestionar equipos
            </NavLink>

            <NavLink to="/admin/laminas" className={linkClass}>
              Gestionar láminas
            </NavLink>

            <NavLink to="/admin/usuarios" className={linkClass}>
              Usuarios
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;