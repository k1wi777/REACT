/* eslint-disable react/react-in-jsx-scope */
import { Form } from "react-bootstrap"
import { AUTO_LANGUAGE, SUPPORTED_LANGUAGES } from "../constants"
import { SectionType, type fromLanguage, type Language } from "../types.d"


type Props =
   | {type: SectionType.From,value : fromLanguage, onChange : (language : fromLanguage) => void}
   | {type: SectionType.To,value : Language, onChange : (language : Language) => void}


export const LanguageSelector = ({onChange,type,value}: Props)=>{
const handleChange = (event: React.ChangeEvent<HTMLSelectElement>)=>{
    onChange(event.target.value as Language);
}

    return(
        <Form.Select aria-label="seleciona el idioma" style={{minWidth: '105px'}} onChange={handleChange} value={value}>
            {type === SectionType.From && <option value={AUTO_LANGUAGE}>Detectar Idioma</option>}
            {Object.entries(SUPPORTED_LANGUAGES).map(([key,literal])=>(
                <option key={key} value={key}>
                    {literal}
                </option>
            ))}
        </Form.Select>
    )
}