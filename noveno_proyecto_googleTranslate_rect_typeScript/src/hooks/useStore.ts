import { useReducer } from "react";
import { type Action, type fromLanguage, type Language, type State } from "../types.d";
import { AUTO_LANGUAGE } from "../constants";

//1 create a initialState
const initialState: State = {
  fromLanguage: "auto",
  toLanguage: "en",
  fromText: "",
  result: "",
  loading: false,
};

//2 create a reducer
export function reducer(state: State, action: Action) {
  const { type } = action;
  switch (type) {
    case "INTERCHANGE_LANGUAGES": {
      if(state.fromLanguage === AUTO_LANGUAGE) return state //logica dentro del estado
      const loading = state.fromText !== '';
      return {
        ...state,
        loading,
        result: '',
        fromLanguage: state.toLanguage,
        toLanguage: state.fromLanguage,
        /* 
        fromText: state.result,
        result: state.fromText */
      };
    }
    case "SET_FROM_LANGUAGE": {
      if(state.fromLanguage === action.payload) return state
      return {
        ...state,
        fromLanguage: action.payload,
        result: '',
        loading: true
      };
    }
    case "SET_TO_LANGUAGE": {
      if(state.toLanguage === action.payload) return state
      return {
        ...state,
        toLanguage: action.payload,
        result: '',
        loading: true
      };
    }
    case "SET_FROM_TEXT": {
      const loading = action.payload !== ''? true : false;
      return {
        ...state,
        loading,
        fromText: action.payload,
        result: "",
      };
    }
    case "SET_RESULT":
      {
        return {
          ...state,
          loading: false,
          result: action.payload,
        };
      }

      return state;
  }
}

export function useStore() {
  const [{ fromLanguage, toLanguage, fromText, result, loading }, dispath] =
    useReducer(reducer, initialState);

  const interchangeLanguages = () => dispath({ type: "INTERCHANGE_LANGUAGES" });

  const setFromLanguage = (payload: fromLanguage) => {
    dispath({ type: "SET_FROM_LANGUAGE", payload });
  };

  const setToLanguage = (payload: Language) => {
    dispath({ type: "SET_TO_LANGUAGE", payload });
  };
  const setFromText = (payload: string) => {
    dispath({ type: "SET_FROM_TEXT", payload });
  };
  const setResult = (payload: string) => {
    dispath({ type: "SET_RESULT", payload });
  };

  return {
    fromLanguage,
    toLanguage,
    fromText,
    result,
    loading,
    interchangeLanguages,
    setFromLanguage,
    setToLanguage,
    setFromText,
    setResult,
  };
}
