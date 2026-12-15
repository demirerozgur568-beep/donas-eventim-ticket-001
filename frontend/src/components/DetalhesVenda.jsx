/**
 * Bloco de detalhes da venda exibido logo abaixo do quadro "Setores e Preços":
 * valores para compra online (com taxa de serviço), Pacote Open Bar,
 * Upgrade Entrada Antecipada, capacidade total, limites, início das vendas,
 * métodos de pagamento e outras informações.
 *
 * Os dados numéricos (valores online e capacidade) são passados por página,
 * pois mudam de local para local (Nubank Parque x Estádio MorumBIS).
 */
export default function DetalhesVenda({
  onlineRows = [],
  capacityRows = [],
  openBar,
  vendaGeral = "09/12/2026 às 10h em www.ticketmaster.com.br e às 11h na Bilheteria Oficial.",
  testId = "detalhes-venda",
}) {
  return (
    <section className="dv" data-testid={testId}>
      <style>{`
        .dv{color:#1a1a1a;font-size:15px;line-height:1.7;}
        .dv .dv-note{font-size:13px;font-weight:700;color:#3c4257;margin:0 0 26px;}
        .dv h3{color:#024DDF;font-size:16px;font-weight:800;letter-spacing:.6px;margin:34px 0 12px;text-transform:uppercase;}
        .dv h4{font-size:14px;font-weight:800;margin:18px 0 6px;color:#1a1a1a;}
        .dv p{margin:0 0 10px;}
        .dv ul{margin:6px 0 10px;padding-left:20px;}
        .dv li{margin-bottom:4px;}
        .dv .dv-table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:8px;}
        .dv table{width:100%;border-collapse:collapse;background:#fff;min-width:560px;}
        .dv th,.dv td{border:1px solid #cfd4de;padding:9px 12px;font-size:14px;text-align:center;}
        .dv th{background:#f5f7fb;font-weight:700;color:#1a1a1a;}
        .dv td.sector{font-weight:600;text-align:left;background:#fafbfe;}
        .dv .dv-legal{font-size:12.5px;color:#5e6473;line-height:1.6;margin-top:10px;}
        .dv .dv-kv{margin:4px 0 0;}
        .dv .dv-kv strong{color:#1a1a1a;}
        @media (max-width:860px){
          .dv{font-size:14px;}
          .dv th,.dv td{padding:7px 9px;font-size:13px;}
        }
        .dv .dv-scroll-hint{display:none;}
        @media (max-width:600px){
          .dv .dv-scroll-hint{display:block;font-size:12px;color:#5e6473;margin:0 0 6px;}
        }
      `}</style>

      <p className="dv-note">
        *Os valores informados correspondem ao preço pago na bilheteria física, sem o acréscimo da taxa de serviço.
      </p>

      <h3>Valores para compra online:</h3>
      <div className="dv-scroll-hint" aria-hidden="true">Deslize a tabela para o lado para ver todos os valores →</div>
      <div className="dv-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Setor</th>
              <th>Tipo de Ingresso</th>
              <th>Valor do Ingresso</th>
              <th>Taxa de Serviço Online</th>
              <th>Valor Total</th>
            </tr>
          </thead>
          <tbody>
            {onlineRows.map((s) =>
              s.rows.map((r, idx) => (
                <tr key={`${s.sector}-${r.tipo}`}>
                  {idx === 0 && (
                    <td className="sector" rowSpan={s.rows.length}>{s.sector}</td>
                  )}
                  <td>{r.tipo}</td>
                  <td>{r.valor}</td>
                  <td>{r.taxa}</td>
                  <td>{r.total}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <h3>Pacote Open Bar</h3>
      <p>
        <strong>Inteira:</strong> {openBar?.inteira}
      </p>
      <p>
        <strong>Meia-Entrada:</strong> {openBar?.meia}
      </p>
      <p>
        Viva uma experiência ainda mais exclusiva, com acesso antecipado ao estádio, área exclusiva com open bar e
        itens exclusivos desenvolvidos especialmente para os fãs.
      </p>
      <h4>Incluso:</h4>
      <ul>
        <li>Acesso à Pista Premium e ao setor exclusivo próximo a house mix com open bar (água, cerveja e refrigerante).</li>
        <li>Acesso antecipado ao estádio, antes da abertura geral dos portões.</li>
        <li>Check-in e fila exclusivos.</li>
        <li>Credencial comemorativa do pacote VIP.</li>
        <li>Item de merchandising exclusivo.</li>
        <li>Classificação 18+.</li>
      </ul>

      <h3>Upgrade Entrada Antecipada</h3>
      <p>
        <strong>Importante:</strong> este pacote não inclui ingresso para o show e é válido exclusivamente para
        portadores de ingressos do setor Pista Premium.
      </p>
      <p>
        Tenha acesso antecipado ao estádio e aproveite a oportunidade de entrar antes da abertura geral dos portões,
        garantindo uma experiência de entrada diferenciada.
      </p>
      <h4>Incluso:</h4>
      <ul>
        <li>Acesso antecipado ao estádio, após a entrada dos participantes do Pacote Open Bar.</li>
        <li>Check-in e fila exclusivos.</li>
        <li>Credencial comemorativa do pacote VIP.</li>
      </ul>

      <h3>Capacidade total:</h3>
      <div className="dv-scroll-hint" aria-hidden="true">Deslize a tabela para o lado para ver todos os valores →</div>
      <div className="dv-table-wrap">
        <table>
          <thead>
            <tr>
              <th>SETOR</th>
              <th>CAPACIDADE</th>
              <th>MEIA-ENTRADA*</th>
            </tr>
          </thead>
          <tbody>
            {capacityRows.map((c) => (
              <tr key={c.setor}>
                <td className="sector">{c.setor}</td>
                <td>{c.capacidade}</td>
                <td>{c.meia}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="dv-legal">
        *Cota de ingressos do tipo meia-entrada, limitada a 40% da capacidade, conforme a Lei Federal n.º 12.933/2013.
        Art. 1º da Lei Federal nº 12.933/13: É assegurado aos estudantes, às pessoas com deficiência e aos jovens de
        baixa renda, com idade entre 15 e 29 anos, o benefício da meia-entrada em espetáculos artístico-culturais e
        esportivos.
      </p>
      <p className="dv-legal">
        Idosos não fazem parte destes números e não estão submetidos à limitação, por estarem enquadrados na Lei
        10.741/2003.
      </p>
      <p className="dv-legal">
        Ingressos do tipo Meia-Entrada PCDs serão oferecidos em todos os setores. No entanto, é importante verificar
        antecipadamente quais deles contam com acessibilidade de acordo com a estrutura fixa do local do evento.
      </p>

      <p className="dv-kv" style={{ marginTop: 18 }}>
        <strong>Taxa de Serviço Online:</strong> 20%
      </p>
      <p className="dv-kv">
        <strong>Limite de ingressos por CPF:</strong> clientes podem comprar até 06 ingressos por data, sendo 02
        meias-entradas.
      </p>

      <h3>Venda geral:</h3>
      <p>
        <strong>Início das Vendas:</strong> {vendaGeral}
      </p>

      <h3>Métodos de pagamento:</h3>
      <h4>Para compras online:</h4>
      <ul>
        <li><strong>Clientes Elo:</strong> cartões de crédito Elo em até 8x sem juros; de 9 a 12x com juros.</li>
        <li><strong>Demais clientes:</strong> cartões de crédito em até 6x sem juros; de 7 a 10x com juros e Pix.</li>
      </ul>
      <h4>Bilheteria Oficial — sem taxa de serviço:</h4>
      <ul>
        <li><strong>Clientes Elo:</strong> cartões de crédito em até 8x sem juros e cartões de débito Elo.</li>
        <li><strong>Demais clientes:</strong> Pix, cartões de crédito em até 6x sem juros, cartões de débito e dinheiro.</li>
      </ul>

      <h3>Outras informações</h3>
      <p>
        <strong>Atenção:</strong> cada ingresso dá direito a uma entrada única, não sendo possível retornar caso deixe
        o local do evento.
      </p>
      <p>
        Os ingressos para compras online serão exclusivamente em formato digital, e estarão disponíveis em até 24 horas
        após a aprovação do pagamento. A funcionalidade de transferência, se permitida pelo promotor do evento, estará
        habilitada 30 dias antes da sua realização.
      </p>
    </section>
  );
}
