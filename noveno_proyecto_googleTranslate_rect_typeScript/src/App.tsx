/* eslint-disable react/react-in-jsx-scope */
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { useStore } from "./hooks/useStore";
import { Container, Row, Col, Button, Stack } from "react-bootstrap";
import { AUTO_LANGUAGE, VOICE_FOR_LANGUAGE } from "./constants";
import { ArrowsIcon, ClipboardIcon, SpeakerIcon } from "./components/icons";
import { LanguageSelector } from "./components/LanguageSelector";
import { SectionType } from "./types.d";
import { TextArea } from "./components/TextArea";
import { useEffect } from "react";
import { translate } from "./services/translate";
import { useDebounce } from "./hooks/useDebounce";

function App() {
  //usar el hook useReducer
  const {
    fromLanguage,
    toLanguage,
    fromText,
    result,
    setFromLanguage,
    setToLanguage,
    interchangeLanguages,
    setFromText,
    setResult,
    loading,
  } = useStore();

  //debounce para controlar la que solo se intente traducir cuando el usuario deje de escribir
  const debouncedFromText =useDebounce(fromText,500);

  useEffect(() => {
    if (debouncedFromText === "") return;
    translate({
      text:debouncedFromText,
      fromLanguage,
      toLanguage,
    })
      .then((result) => {
        if (result == null) return;
        setResult(result);
      })
      .catch(() => {
        setResult("ERROR");
      });
  }, [debouncedFromText, toLanguage, fromLanguage]);

  const  handleClipboard =()=>{
    
    navigator.clipboard.writeText(result).catch(()=>{});
  } 
  const handleSpeak = ()=>{
    const utterance = new SpeechSynthesisUtterance(result)
    utterance.lang = VOICE_FOR_LANGUAGE[toLanguage]
    speechSynthesis.speak(utterance)
  }

  return (
    <Container fluid>
      <h1>Google Translate</h1>
      <Row>
        <Col>
          <Stack gap={2}>
            <LanguageSelector
              type={SectionType.From}
              value={fromLanguage}
              onChange={setFromLanguage}
            />
            <TextArea
              value={fromText}
              type={SectionType.From}
              onChange={setFromText}
            />
          </Stack>
        </Col>
        <Col xs="auto">
          <Button
            variant="link"
            disabled={fromLanguage === AUTO_LANGUAGE}
            onClick={interchangeLanguages}
          >
            <ArrowsIcon />
          </Button>
        </Col>
        <Col>
          <Stack gap={2}>
            <LanguageSelector
              type={SectionType.To}
              value={toLanguage}
              onChange={setToLanguage}
            />
            <div style={{position: 'relative'}}>
            <TextArea
              loading={loading}
              value={result}
              type={SectionType.To}
              onChange={setResult}
            />
            <div style={{position: 'absolute', left: 0, bottom:0, display: 'flex'}} >
            <Button 
            variant="link"          
            onClick={handleClipboard}
            >
              <ClipboardIcon/>
            </Button>
            <Button 
            variant="link"          
            onClick={handleSpeak}
            >
              <SpeakerIcon/>
            </Button>

            </div>
            </div>
          </Stack>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
