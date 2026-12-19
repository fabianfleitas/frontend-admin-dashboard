import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

// Estructura principal del dashboard: barra lateral fija, cabecera y contenido enrutado.

/** Layout con `Sidebar`, `Header` y un `<main>` que aloja el `Outlet` de rutas. */
export function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}