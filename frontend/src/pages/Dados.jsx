import IframePage from "../components/IframePage";

export default function Dados() {
  return (
    <IframePage
      src="/dados.html"
      title="Dados pessoais - Rio Carnaval 2027"
      testId="dados-iframe"
      subtitle="Carregando seus dados"
    />
  );
}
