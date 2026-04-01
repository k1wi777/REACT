import type { fromLanguage, Language } from "../types";

//ESTO NO DEBE SER PUBLICADO SINO SE COLARÁ LA API KEY EN EL CLIENTE
// ESTO SE HACE PORQUE EN EL CURSO ESTAMOS ENFOCADOS EN REACT Y TYPESCRIP
//DEBES CREAR UNA API PARA ESTO
/* 
const authKey = "bbc37d56-3fe1-411a-a216-727adae238b1:fx"; // replace with your key */

export async function translate({
  text,
  fromLanguage,
  toLanguage,
}: {
  text: string;
  fromLanguage: fromLanguage;
  toLanguage: Language;
}) {
    if(fromLanguage === toLanguage) return text
    
  const translate = fromLanguage === "auto" ? "es" : fromLanguage;
  const response = await fetch(
    `https://api.mymemory.translated.net/get?q=${text}&langpair=${translate}|${toLanguage}`,
  );
  const json = await response.json();
  const translation = json.responseData.translatedText;

  return translation;
}
