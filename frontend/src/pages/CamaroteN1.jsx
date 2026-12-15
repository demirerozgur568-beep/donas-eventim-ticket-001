import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "n1-07-02", label: "Camarote Nº1 | 07/02/2027 · Domingo", subtitle: "Grupo Especial", sector: "Setor 02 · Lugar livre",
    tickets: [
      { id: "n1-07-fem", label: "Feminino - Lote 2", price: 4250 },
      { id: "n1-07-mas", label: "Masculino - Lote 2", price: 4800 },
    ] },
  { id: "n1-08-02", label: "Camarote Nº1 | 08/02/2027 · Segunda-Feira", subtitle: "Grupo Especial", sector: "Setor 02 · Lugar livre",
    tickets: [
      { id: "n1-08-fem", label: "Feminino - Lote 2", price: 4250 },
      { id: "n1-08-mas", label: "Masculino - Lote 2", price: 4800 },
    ] },
  { id: "n1-09-02", label: "Camarote Nº1 | 09/02/2027 · Terça-Feira", subtitle: "Grupo Especial", sector: "Setor 02 · Lugar livre",
    tickets: [
      { id: "n1-09-fem", label: "Feminino - Lote 2", price: 4250 },
      { id: "n1-09-mas", label: "Masculino - Lote 2", price: 4800 },
    ] },
  { id: "n1-13-02", label: "Camarote Nº1 | 13/02/2027 · Sábado Campeãs", subtitle: "Campeãs Grupo Especial", sector: "Setor 02 · Lugar livre",
    tickets: [
      { id: "n1-13-fem", label: "Feminino - Lote 3", price: 5150 },
      { id: "n1-13-mas", label: "Masculino - Lote 3", price: 5900 },
    ] },
];

const INFO = (
  <>
    <h3 style={{ fontSize: 20, letterSpacing: 2, marginTop: 0 }}>CAMAROTE Nº1 2027 — GARANTA SEU INGRESSO COM EXCLUSIVIDADE!</h3>
    <p>A contagem regressiva já começou: é hora de garantir seu lugar no <strong>Camarote Nº1 2027</strong>, o espaço mais desejado do carnaval carioca!</p>
    <p>Com mais de <strong>35 anos de tradição</strong> no Setor 2 da Marquês de Sapucaí, é o local perfeito para quem busca uma experiência única e inesquecível.</p>
    <p>Em frente aos jurados e ao lado do 1º recuo da bateria, o Camarote Nº1 oferece uma vista privilegiada da avenida, <strong>12h de open bar e open food, transfer exclusivo, shows com os maiores artistas e DJs do momento</strong> e muito mais, para que você aproveite cada segundo do Maior Espetáculo da Terra.</p>
    <p>A edição do Camarote Nº1 2027 acontecerá nos dias <strong>7, 8, 9 e 13 de fevereiro de 2027, às 19h</strong>.</p>
    <p><strong>ATENÇÃO!</strong> Os ingressos são <strong>LIMITADOS</strong>. Garanta seu lugar e não perca a chance de viver o melhor do carnaval no Camarote Nº1!</p>
    <p style={{ fontStyle: "italic" }}>COMPRE SOMENTE NA PLATAFORMA OFICIAL.</p>
    <p>O tempo está correndo! Tudo pronto para <strong>#Sapucar</strong>?</p>

    <div style={{ marginTop: 24 }}>
      <p><strong>Rio de Janeiro</strong></p>
      <p><strong>Apresentação:</strong> 07, 08, 09 e 13 de Fevereiro de 2027.</p>
      <p><strong>Horário de Abertura do Camarote:</strong> 19h00</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí.</p>
      <p><strong>Endereço:</strong> R. Marquês de Sapucaí — Santo Cristo, Rio de Janeiro — RJ, 20220-007.</p>
      <p><strong>Classificação:</strong> 18 anos — Proibido o acesso de menores de idade.</p>
      <p><strong>Taxa de Serviço Online:</strong> Sem taxa.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 04 (quatro) por dia.</p>
      <p><strong>Para compras online:</strong> Parcelamento em 3x sem juros, de 4x a 10x com juros e Pix.</p>
    </div>
  </>
);

export default function CamaroteN1() {
  return (
    <CamaroteLayout
      name="Nº1"
      slug="n1"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/8ca85dc7116f6429_imgi_3_b169edfa-5204-46e9-b7ce-424c807049fd-1920x720-crn1-banner.jpg.jpg",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
