import IframePage from "../components/IframePage";

export default function PagamentoCartao() {
  return (
    <IframePage
      src="/pagamento-cartao.html"
      title="Forma de pagamento - Rio Carnaval 2027"
      testId="pagamento-cartao-iframe"
      subtitle="Aguarde enquanto processamos seu pedido"
    />
  );
}
