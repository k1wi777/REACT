import { useState, useEffect } from "react";

export function useCatImage({fact  }){
    const [imageUrl, setImageUrl] = useState();
      useEffect(() => {
    if (!fact) return;

    const firstWord = fact.split(" ")[0]; //separador y posicion de la primera palabra
    // les tres primeras palabras seria :
    const threeWord = fact.split(" ", 3).join(" ");
    console.log(threeWord);
    console.log(firstWord);

    fetch(
      `https://cataas.com/cat/says/${threeWord}?size=50&color=red&json=true`,
    )
      .then((res) => res.json())
      .then((response) => {
        const { url } = response;
        console.log(url);
        setImageUrl(url);
      });
  }, [fact]);

  return {imageUrl}
} // custome hooke , encargado de devolver { imageUrl : 'https://...'}