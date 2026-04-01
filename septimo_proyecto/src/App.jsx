import { useEffect, useState } from "react";

function App() {
  const [enabled, setEnabled] = useState(false);
  const [position , setPosition] = useState({x:0,y:0});

  useEffect(() => {
    console.log("effec ," + enabled);
    const handleMove = (event) => {
      const { clientX, clientY } = event;
      // console.log("handlemove", { clientX, clientY });
      setPosition({x:clientX,y:clientY});
    };
    console.log(enabled);
    if (enabled) {
      window.addEventListener("pointermove", handleMove);
    }

    //cleanup , cuando el componente se desmonta
    
    return ()=>{window.removeEventListener("pointermove", handleMove);} // limpiar la suscripcion del evento
  }, [enabled]);

  return (
    <main>
      <div
        style={{
          position: "absolute",
          backgroundColor: "#09f",
          borderRadius: "50%",
          opacity: 0.8,
          pointerEvents: "none",
          left: -20,
          top: -20,
          width: 40,
          height: 40,
          transform: `translate(${position.x}px , ${position.y}px)`,
        }}
      ></div>
      <button
        onClick={() =>
          setEnabled((lastEnabled) => {
            return !lastEnabled;
          })
        }
      >
        {enabled ? "Desactivar " : "Activar"} seguir puntero
      </button>
    </main>
  );
}
export default App;
