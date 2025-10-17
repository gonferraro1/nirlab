import { Outlet, Link } from "react-router-dom";
import LogoNIR from "./components/LogoNIR";
import Footer from "./components/Footer";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

// 1. Reintroducimos el componente ListItem para los items del dropdown
const ListItem = ({ href, title, children }) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          to={href}
          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
};

// 2. Definimos las aplicaciones que aparecerán en el menú
const applications = [
  {
    title: "Fuerzas de Seguridad",
    href: "/seguridad",
    description: "Identificación de narcóticos y explosivos en el sitio."
  },
  {
    title: "Reducción de Daños",
    href: "/reduccion-de-danos",
    description: "Análisis rápido de más de 150 sustancias ilícitas."
  },
  {
    title: "Medicamentos Falsificados",
    href: "/medicina",
    description: "Detección de productos médicos de calidad inferior."
  },
  {
    title: "Análisis de Cannabinoides",
    href: "/cannabis",
    description: "Cuantificación de THC, CBD, y CBG en segundos."
  },
  {
    title: "Soluciones a Medida",
    href: "/contacto", // Llevamos a contacto para soluciones a medida
    description: "Desarrollo de análisis NIR personalizados para su industria."
  }
];


function App() {
  return (
    <div id="top" className="flex flex-col min-h-screen">

      {/* ✅ CORRECCIÓN 1: Agregamos 'relative z-50' al header */}
      <header className="relative z-50 w-full flex items-center bg-cyan-700 py-2 px-4">
        <LogoNIR /> {/* Quitamos las clases de aquí para que el componente las controle */}
        <div className="flex-grow flex justify-start ml-8">
          <NavigationMenu>
            <NavigationMenuList className="space-x-4">

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link to="/" className="font-semibold text-lg px-4 py-2 text-white hover:text-slate-200 rounded-md">
                    Inicio
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  {/* ✅ CORRECCIÓN 2: Ruta correcta a la página de producto */}
                  <Link to="/producto" className="font-semibold text-lg px-4 py-2 text-white hover:text-slate-200 rounded-md">
                    Producto
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent font-semibold text-lg px-4 py-2 text-white hover:text-slate-200 rounded-md">
                  {/* ✅ CORRECCIÓN 3: Ruta correcta a la página principal de aplicaciones */}
                  <Link to="/aplicaciones">Aplicaciones</Link>
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {applications.map((app) => (
                      <ListItem
                        key={app.title}
                        title={app.title}
                        href={app.href}
                      >
                        {app.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link to="/contacto" className="font-semibold text-lg px-4 py-2 text-white hover:text-slate-200 rounded-md">
                    Contacto
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;

