import { useEffect } from "react";

export default function Search({ routeParams }) {
    useEffect(()=>{
        document.title = `has buscado ${routeParams.query}`
    })
  return (
    <h1>
      has buscado: "
      <strong style={{ color: "yellow" }}>{routeParams.query}</strong>"
    </h1>
  );
}
