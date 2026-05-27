import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const role = user?.rol || user?.role;

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold"
      : "text-gray-700 hover:text-blue-600 transition";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const homePath = isAuthenticated
    ? role === "admin"
      ? "/admin"
      : "/mi-coleccion"
    : "/";

  return (
    <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        {/* Logo */}
        <Link to={homePath} className="flex items-center gap-2">
          <span className="rounded-lg bg-blue-600 px-3 py-2 text-lg font-bold text-white">
            PT
          </span>

          <span className="text-xl font-bold text-gray-800">
            PaniniTracker
          </span>
        </Link>

        {/* Links principales */}
        <div className="hidden items-center gap-6 md:flex">
          <NavLink to={homePath} className={linkClass}>
            Inicio
          </NavLink>

          {isAuthenticated && role === "coleccionista" && (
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

          {isAuthenticated && role === "admin" && (
            <>
              <NavLink to="/admin" className={linkClass}>
                Panel admin
              </NavLink>

              <NavLink to="/admin/equipos" className={linkClass}>
                Equipos
              </NavLink>

              <NavLink to="/admin/laminas" className={linkClass}>
                Láminas
              </NavLink>

              <NavLink to="/admin/usuarios" className={linkClass}>
                Usuarios
              </NavLink>

              <NavLink to="/intercambios" className={linkClass}>
                Intercambios
              </NavLink>
            </>
          )}
        </div>

        {/* Acciones */}
        <div className="flex items-center gap-3">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="rounded-lg border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
              >
                Iniciar sesión
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Registrarse
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <div className="hidden text-right text-sm md:block">
                <p className="font-semibold text-gray-800">
                  {user?.nombre || "Usuario"}
                </p>
                <p className="text-gray-500">{role}</p>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;