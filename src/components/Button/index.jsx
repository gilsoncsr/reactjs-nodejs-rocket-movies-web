import { Container } from "./styles";

export function Button({
  title,
  customStyle,
  type = "button",
  loading = false,
  ...rest
}) {
  return (
    <Container type={type} style={customStyle} disabled={loading} {...rest}>
      {loading ? "Carregando..." : title}
    </Container>
  );
}
