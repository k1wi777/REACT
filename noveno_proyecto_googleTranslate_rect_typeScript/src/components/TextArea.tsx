/* eslint-disable react/react-in-jsx-scope */
import { Form } from "react-bootstrap";
import { SectionType } from "../types.d";

interface Props {
  type: SectionType;

  loading?: boolean;
  onChange: (value: string) => void;
  value: string;
}

const commonStyles = { border: 0, height: "200px", resize: 'none'
 };

const getPlaceholder = ({
  type,
  loading,
}: {
  type: SectionType;
  loading?: boolean;
}) => {
  if (type === SectionType.From) return "introducir texto";
  if (loading) return "Traduciendo...";
  return "Traducción";
};

export const TextArea = ({
  loading,
  type,
  value,
  onChange,
}: Props) => {
  const styles =
    type !== SectionType.From
      ? {
          ...commonStyles,
          backgroundColor: "#f5f5f5",
        }
      : commonStyles;

      const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) =>{
        onChange(event.target.value);
      }
  return (
    <Form.Control
      as="textarea"
      placeholder={getPlaceholder({ type, loading })}
      autoFocus={type === SectionType.From}
      disabled={type === SectionType.To}
      style={styles}
      value={value}
      onChange={handleChange}
    ></Form.Control>
  );
};
