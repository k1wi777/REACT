import { useCatFact } from "../../hooks/useCatFact";
import "./APP.css";
import { useCatImage } from "../../hooks/useCatImage"; //custome hooke , encargado de devolver { imageUrl : 'https://...'}



export default function App() {
  const { fact, refreshFact } = useCatFact();
  const { imageUrl } = useCatImage({ fact });

  const handleClick = async () => {
    refreshFact();
  };

  return (
    <main>
      <h1>Apps de gatos ^^</h1>
      <button onClick={handleClick}>Get new fact</button>
      {fact && <p>{fact}</p>}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={`imagen extraida usando las primeras tres palabras de ${fact}`}
        />
      )}
    </main>
  );
}
