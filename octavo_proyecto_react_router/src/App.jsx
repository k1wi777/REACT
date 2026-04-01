import { lazy } from "react"; // para intentar cargar el minimo contenido posible cuando no sea necesario
import "./App.css";


// import HomePage from "./pages/HomePage";       // import estatico
// import AboutPage from "./pages/AboutPage";    // import estatico
// import Page404 from "./pages/404";
import Router from "./Router";
import Search from "./pages/Search";
import { Route } from "./Route,";
import { Suspense } from "react";

//import dinamico
const LazyPage404 = lazy(()=> import('./pages/404'))
const LazyHomePage = lazy(()=>import("./pages/HomePage")) 
const LazyAboutPage= lazy(()=> import( './pages/AboutPage')) //ese import devuelve una promesa

//con esta constante estamos creando todas las rutas nagevables que queramos de nuestra aplicaqcion
const appRoutes = [
 
  {
    path: '/search/:query',
    Component : Search
  }
];



function App() {
  return (
    <>
      <main>
        <Suspense fallback={<div>loading...</div>}>
        <Router routes={appRoutes} defaultComponent={LazyPage404}>
          <Route path='/' Component={LazyHomePage}/>
          <Route path='/about' Component={LazyAboutPage}/>
        </Router>
        </Suspense>
        
      </main>
    </>
  );
}

export default App;
