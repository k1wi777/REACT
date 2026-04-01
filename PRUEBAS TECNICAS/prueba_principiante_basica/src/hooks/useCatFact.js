import { useEffect, useState } from "react";
import { getRandomFact } from "../services/facts.js";

export const useCatFact = () => {
  const [fact, setFact] = useState();

  const refreshFact = () => {
    getRandomFact().then((newFact) => setFact(newFact));
  };
  // los efectos deberias tener una unica responsabilildad como buena practica
  //recuperar la cita al cargar la pagina
  useEffect(refreshFact, []);

  return { fact, refreshFact };
};