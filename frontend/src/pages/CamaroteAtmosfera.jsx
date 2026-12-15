import CamaroteLayout from "./CamaroteLayout";

const makeDay = (id, label, subtitle, fem, mas) => ({
  id, label, subtitle, sector: "Setor 08 · Lugar livre",
  tickets: [
    { id: `${id}-fem`, label: "Feminino | Lote 1", price: fem },
    { id: `${id}-mas`, label: "Masculino | Lote 1", price: mas },
  ],
});

const DATES = [
  makeDay("atm-05-02", "Camarote Atmosfera | 05/02/2027 · Sexta-Feira", "Série Ouro", 1890, 2290),
  makeDay("atm-06-02", "Camarote Atmosfera | 06/02/2027 · Sábado", "Série Ouro", 2090, 2490),
  makeDay("atm-07-02", "Camarote Atmosfera | 07/02/2027 · Domingo", "Grupo Especial", 2790, 3390),
  makeDay("atm-08-02", "Camarote Atmosfera | 08/02/2027 · Segunda-Feira", "Grupo Especial", 2890, 3490),
  makeDay("atm-09-02", "Camarote Atmosfera | 09/02/2027 · Terça-Feira", "Grupo Especial", 3190, 3790),
  makeDay("atm-13-02", "Camarote Atmosfera | 13/02/2027 · Sábado Campeãs", "Campeãs Grupo Especial", 3490, 4090),
];

const INFO = (
  <>
    <h3 style={{ fontSize: 22, letterSpacing: 2, marginTop: 0 }}>O CARNAVAL GANHA UMA NOVA ATMOSFERA.</h3>
    <p>Na Marquês de Sapucaí, a música, a energia da avenida e a força dos encontros criam algo que vai além do espetáculo.</p>
    <p>Em 2027, a <strong>We Make</strong> e o <strong>Privilège</strong> se unem para dar vida ao <strong>Camarote Atmosfera</strong>: uma experiência que reúne diferentes formas de sentir o Carnaval, em um espaço pensado para viver cada instante de um jeito único.</p>
    <p>Com localização no <strong>Setor 8</strong>, estrutura distribuída em três andares, vista privilegiada dos desfiles e uma <strong>boate inédita na Sapucaí com 10 m de pé-direito</strong>, o Atmosfera conecta a intensidade da avenida a uma experiência que continua para além dela.</p>
    <p>Mais do que assistir ao Carnaval. Uma nova forma de sentir tudo o que acontece.</p>
    <p><strong>Camarote Atmosfera · 05, 06, 07, 08, 09 e 13 de fevereiro · Sapucaí, 2027.</strong></p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>LOCALIZAÇÃO</h3>
    <p style={{ marginTop: 8 }}>Setor 8 — Sambódromo da Marquês de Sapucaí.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>PROGRAMAÇÃO POR DIA</h3>
    <div style={{ marginTop: 12 }}>
      <p><strong>05/02 (sexta-feira)</strong><br/>VINTAGE CULTURE · MATHEUS FERNANDES · YAN · ARIEL B · DOOZIE · RAFA M · SAMMI.<br/><em>Escolas:</em> São Clemente · Unidos do Jacarezinho · Unidos do Porto da Pedra · Acadêmicos de Vigário Geral · Acadêmicos de Niterói · União da Ilha do Governador · Unidos da Ponte · Unidos de Bangú.</p>
      <p><strong>06/02 (sábado)</strong><br/>LUDMILLA · MAZ · LOCOS · MANEIRINHO · NICKO · SAMMI.<br/><em>Escolas:</em> Acadêmicos de Santa Cruz · Inocentes de Belford Roxo · Estácio de Sá · Unidos de Padre Miguel · Arranco do Engenho de Dentro · Império Serrano · Em Cima da Hora · Botafogo Samba Clube · União do Parque Acari.</p>
      <p><strong>07/02 (domingo)</strong><br/>IZA · CLAYTON & ROMÁRIO · 5521 · JACKSON · KAIQUE · ISE · SAMMI.<br/><em>Escolas:</em> União de Maricá · Beija-Flor de Nilópolis · Paraíso do Tuiuti · Unidos de Vila Isabel.</p>
      <p><strong>08/02 (segunda)</strong><br/>MARINA SENA · HENRY FREITAS · XANDE DE PILARES · PETE TONG · FELIPE MAR · CIX.<br/><em>Escolas:</em> Mocidade Independente de Padre Miguel · Unidos da Tijuca · Acadêmicos do Salgueiro · Imperatriz Leopoldinense.</p>
      <p><strong>09/02 (terça)</strong><br/>ALESSO · BELO · KELNER · SARAH STENZEL · TUDO JUNTO · CIX · SAMMI.<br/><em>Escolas:</em> Portela · Unidos do Viradouro · Acadêmicos do Grande Rio · Estação Primeira de Mangueira.</p>
      <p><strong>13/02 (Sábado das Campeãs)</strong><br/>LÉO SANTANA · DENNIS · DUBDOGZ · THIAGO MARTINS · MOLEJO · ISE · SAMMI.<br/><em>Escolas:</em> a definir.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>OPEN BAR & OPEN FOOD</h3>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Buffet all inclusive com jantar, café da manhã, sobremesas, comida japonesa e estações diversas.</li>
      <li>Full open bar com seleção premium de bebidas, mixologistas e drinks exclusivos.</li>
      <li>Mais informações sobre o cardápio completo serão divulgadas em breve.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>EXPERIÊNCIAS E ESTRUTURA</h3>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Três andares de estrutura e ambientes para viver o Carnaval.</li>
      <li>Boate inédita com 10 m de pé-direito e isolamento acústico.</li>
      <li>Espaço Beauty e Relax, com retoques de maquiagem e cabelo, massagem, barbearia e reflexologia.</li>
      <li>Pontos para carregamento de celular.</li>
      <li>Chapelaria.</li>
      <li>Espaços temáticos e cenográficos.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>ACESSIBILIDADE</h3>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Banheiros adaptados para pessoas com deficiência e idosos.</li>
      <li>Rampas de acesso para a área das frisas.</li>
      <li>Elevador exclusivo.</li>
      <li>Adequações para atendimento a pessoas neurodivergentes.</li>
      <li>Site com informações audíveis e em Libras.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>INFORMAÇÕES SOBRE O EVENTO</h3>
    <div style={{ marginTop: 12 }}>
      <p><strong>Datas:</strong> 05, 06, 07, 08, 09 e 13 de fevereiro de 2027.</p>
      <p><strong>Local:</strong> Setor 8 — Sambódromo da Marquês de Sapucaí.</p>
      <p><strong>Endereço:</strong> Rua Marquês de Sapucaí, Santo Cristo, Rio de Janeiro — RJ, CEP 20220-007.</p>
      <p><strong>Horário de Abertura:</strong> 19h.</p>
      <p><strong>Classificação etária:</strong> A partir de 7 anos. Menores de 16 anos só podem entrar no Sambódromo devidamente acompanhados dos responsáveis legais e receberão pulseira indicativa da LIESA no portão principal do Setor.</p>
      <p><strong>Formas de pagamento:</strong> Pix ou cartão de crédito, com parcelamento em até 3 vezes sem juros ou de 4 a 6 vezes com juros.</p>
      <p><strong>Taxa de Serviço Online:</strong> Não há.</p>
      <p><strong>Limite de ingressos:</strong> 04 por CPF, por dia.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>CREDENCIAMENTO, MEETING POINT E RETIRADA DO KIT</h3>
    <p style={{ marginTop: 8 }}>O credenciamento é obrigatório para todos os participantes. O credenciamento e o meeting point oficial serão realizados no <strong>Shopping Fashion Mall</strong>, onde também ocorrerá a retirada dos abadás e do kit oficial.</p>
    <p>Estrada da Gávea, 899, São Conrado, Rio de Janeiro — RJ.</p>
    <p>Datas, horários e documentos necessários serão divulgados nos canais oficiais.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>INFORMAÇÕES IMPORTANTES</h3>
    <div style={{ marginTop: 12, fontSize: 14 }}>
      <p><strong>Ingressos —</strong> O Camarote Atmosfera não se responsabiliza por compras realizadas por terceiros ou em canais não oficiais. Adquira seu ingresso exclusivamente pelos canais oficiais de venda.</p>
      <p><strong>Uso do abadá —</strong> é obrigatório utilizar o abadá oficial do Camarote Atmosfera correspondente ao dia do desfile para acessar e permanecer no espaço.</p>
      <p><strong>Customização do abadá —</strong> não é permitido alterar ou remover a logomarca, que deverá permanecer visível na parte frontal da peça. A cor original de cada dia deverá ser preservada. O descumprimento poderá impedir a entrada ou resultar na retirada do espaço.</p>
      <p><strong>Uso de imagem —</strong> durante o evento, poderão ser realizadas fotografias, filmagens e gravações para fins de divulgação, comunicação e registro. Ao adquirir o ingresso, o participante declara estar ciente da possibilidade de captação de sua imagem no ambiente do evento. As imagens também poderão ser utilizadas para fins de segurança e, quando legalmente cabível, compartilhadas com as autoridades competentes.</p>
    </div>
  </>
);

export default function CamaroteAtmosfera() {
  return (
    <CamaroteLayout
      name="Atmosfera"
      slug="atmosfera"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/787f80168c09ba45_imgi_3_b8a248d4-10f1-4bc3-9c23-f263e273b6e4-atm-capa-sympla-1.png",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
