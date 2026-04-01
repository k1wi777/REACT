import { Link} from '../Link.jsx'

export default function HomePage() {
  return (
    <>
      <h1>home</h1>
      <p>esta es una pagina de ejemplo para crear un react router desde 0</p>
      <Link to={"/about"}>ir a sobre nosotros</Link>
    </>
  );
}