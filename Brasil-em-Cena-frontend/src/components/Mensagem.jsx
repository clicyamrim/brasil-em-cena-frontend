export default function Mensagem({ tipo = "erro", children }) {
  return <div className={`mensagem mensagem-${tipo}`}>{children}</div>;
}
