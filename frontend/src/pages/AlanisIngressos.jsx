import CamaroteLayout from "./CamaroteLayout";

const BANNER = "/alanis/banner.jpg";
const SECTORS = [
  { key: "pista-premium", name: "Pista Premium Itaú Personnalité", price: 1294 },
  { key: "hot-seat-leste", name: "Hot Seat Leste", price: 1294 },
  { key: "hot-seat-oeste", name: "Hot Seat Oeste", price: 1294 },
  { key: "cadeira-inferior", name: "Cadeira Inferior", price: 904 },
  { key: "pista", name: "Pista", price: 774 },
  { key: "cadeira-superior", name: "Cadeira Superior", price: 644 },
];
const DATE_ID = "alanis-18-11-2027";

const tickets = SECTORS.flatMap((s) => [
  { id: `alanis-${s.key}-inteira`, label: `${s.name} · Inteira`, price: s.price },
  { id: `alanis-${s.key}-meia`, label: `${s.name} · Meia-entrada`, price: s.price / 2 },
]);

const dates = [
  {
    id: DATE_ID,
    label: "Quinta-feira, 18/11/2027 · 20:30",
    subtitle: "Nubank Parque · São Paulo/SP · valores com taxas incluídas",
    sector: "Nubank Parque · Escolha o setor",
    tickets,
  },
];

export default function AlanisIngressos() {
  return (
    <CamaroteLayout
      name="Alanis Morissette"
      slug="alanis"
      variant="accordion"
      defaultOpenId={DATE_ID}
      maxQty={6}
      hero={{ image: BANNER, ratio: "1240 / 480" }}
      posterImage="/alanis/mapa.jpg"
      pageTitle="ALANIS MORISSETTE — Thank U, Brasil"
      pageSubtitle="Quinta-feira, 18/11/2027 · 20:30 · Nubank Parque, São Paulo"
      venueLabel="Nubank Parque — São Paulo"
      eventTitle="ALANIS MORISSETTE"
      dates={dates}
      info={
        <div data-testid="alanis-info">
          <img src="/alanis/mapa.jpg" alt="Mapa dos setores do Nubank Parque" style={{ display: "block", width: "100%", maxWidth: 520, borderRadius: 4, margin: "0 0 20px" }} />
          <p><strong>Pré-venda Itaú Private e Personnalité:</strong> 14/12 às 10h no site (apenas online).</p>
          <p><strong>Pré-venda Clientes Itaú:</strong> 15/12 às 10h no site (apenas online).</p>
          <p><strong>Venda Geral:</strong> 16/12 às 10h no site e às 11h na bilheteria.</p>
          <p>Seu QR code estará disponível apenas 24 horas antes do evento. Não será possível entrar utilizando ingressos impressos ou capturas de tela.</p>
        </div>
      }
    />
  );
}
