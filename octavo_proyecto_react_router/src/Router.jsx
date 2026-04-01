import { useEffect } from "react";
import { useState } from "react";
import { EVENTS } from "./const";
import { match } from "path-to-regexp";
import { Children } from "react";

export default function Router({
  children,
    routes = [],
  defaultComponent: DefaultComponent = () => <h1>404</h1>,
}) {
    
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const onLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener(EVENTS.PUSHSTATE, onLocationChange);
    window.addEventListener(EVENTS.POPSTATE, onLocationChange);

    //asegurar que limpiamos el evento
    return () => {
      window.removeEventListener(EVENTS.PUSHSTATE, onLocationChange);
      window.removeEventListener(EVENTS.POPSTATE, onLocationChange);
    };
  }, []);

  let routeParams = {};

  //add las routes que vienen del children <Route /> components
  const routesFromChildren= Children.map(children, ({props,type}) =>{
    
    const {name} =type
    const isRoute = name === 'Route';
      
    return isRoute ? props : null;
  })

  //concatenar las rutas que nos estan pasando por props con las rutas que nos pasan por los children
  const routesToUse = routes.concat(routesFromChildren).filter(Boolean)

  const Page = routesToUse.find(({ path }) => {
    if (path === currentPath) return true;


    //hemos usando path-to-regexp
    // para poder detectar rutas dinamicas , por ejemplo : '/search/:query'
    const matchUrl = match(path, { decode: decodeURIComponent });
    const matched = matchUrl(currentPath);
    if (!matched) return false;

    //para :  '/search/:query' guardar los parametros de la url que eran dinamicos
    routeParams = matched.params; // {query: '...'} // /search/'...'
    return true;
  })?.Component;
  return Page ? (
    <Page routeParams={routeParams} />
  ) : (
    <DefaultComponent routeParams={routeParams} />
  );
}
