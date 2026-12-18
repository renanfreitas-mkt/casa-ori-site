import { useState, type ReactNode } from "react";
import { ShaderBackground } from "@/components/ui/sih";
import { Reveal } from "../Reveal";
import { QuizModal } from "../quiz/QuizFlow";
import {
  DepoimentoAbismo,
  FrasesRotativas,
  HeroPagina,
  Kicker,
  PainelAbismo,
  Pilula,
  PodcastInstagram,
  SecaoClara,
  useCantos,
  Titulo,
  TituloPagina,
  VualaAbismo,
  fonte,
  serifa,
} from "./abismo-ui";
import {
  CAROL,
  DEPOIMENTOS,
  DEPOIMENTOS_VUALA,
  HOME,
  PAGINAS,
  NOME,
  PILARES,
  PREMISSAS,
  QUIZ_CNPJ_URL,
  QUIZ_CPF_URL,
  V2_COPY,
  WHATSAPP_URL,
  FAQ_PF,
  FAQ_PJ,
  SISTEMA_ORI,
  type PerguntaFaq,
  type ServicoNovo,
} from "../content";
import carolLaptop from "@/assets/carol-laptop.jpeg.asset.json";
import cartasConstelacao from "@/assets/cartas-constelacao.jpg.asset.json";
import fotoEmpresa1 from "@/assets/empresa-DSC00558.jpg.asset.json";
import fotoEmpresa2 from "@/assets/empresa-DSC00574.jpg.asset.json";
import logoAsset from "@/assets/casa-ori-logo.jpg.asset.json";

/*
 * PÁGINAS INTERNAS NA ESTÉTICA DO ABISMO (Para você, Para empresas, Sistema ORI, Sobre, Contato).
 * REGRA: os textos são exatamente os das páginas anteriores (content.ts e os rótulos fixos de EditorialPages.tsx).
 * Só muda o layout.
 */

// Animação de seda no topo: Para você num verde mais claro, Para empresas num verde mais escuro.
const SEDA_PF = ["#163A29", "#3E7A58", "#8CC48E", "#E6F2D2"];
const SEDA_PJ = ["#040E0A", "#0F2E21", "#26533C", "#5E8A68"];
// Sistema ORI, Sobre e Contato: um verde-sálvia entre os dois
const SEDA_ORI = ["#0F2419", "#26533C", "#6E8F6A", "#D5E2C8"];

/** Fundo de seda com véu escuro (topos sem a foto do abismo com a pessoa). */
function FundoSeda({ paleta }: { paleta: string[] }) {
  return (
    <>
      <ShaderBackground paleta={paleta} className="absolute inset-0 -z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[rgba(10,24,16,.42)]" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-[linear-gradient(180deg,rgba(10,24,16,.45)_0%,rgba(10,24,16,0)_100%)]" />
    </>
  );
}

const lead = "text-[16px] font-light leading-relaxed md:text-[18px]";

/* ---------------- peças das páginas ---------------- */

/** Topo com frases rotativas (Para você / Para empresas). */
function AberturaAbismo({
  kicker,
  frases,
  texto,
  cta,
  ctaHref,
  onCta,
  paleta,
}: {
  kicker: string;
  frases: readonly string[];
  texto: string;
  cta: string;
  ctaHref?: string;
  onCta?: () => void;
  /** cores da animação de seda ao fundo (do mais escuro ao mais claro) */
  paleta: string[];
}) {
  const { cartao } = useCantos();
  return (
    <HeroPagina
      lado={
        // vidro escuro discreto: o texto lê bem mesmo quando a seda clareia atrás dele
        <Reveal delay={180}>
          <div className={`${cartao} border border-white/10 bg-[rgba(10,24,16,.38)] p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,.6)] backdrop-blur-md md:p-8`}>
            <p className={`max-w-[30rem] text-[#F0F1EB]/92 ${lead}`}>{texto}</p>
            <div className="mt-7">
              <Pilula href={onCta ? undefined : ctaHref} onClick={onCta} tom="claro">
                {cta}
              </Pilula>
            </div>
          </div>
        </Reveal>
      }
      fundo={
        <>
          <ShaderBackground paleta={paleta} className="absolute inset-0 -z-20" />
          {/* topo horizontal: texto dos dois lados, então o véu cobre a largura toda para o branco ler bem sobre a seda */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-[rgba(10,24,16,.42)]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,24,16,.25)_0%,rgba(10,24,16,0)_45%,rgba(10,24,16,.25)_100%)]" />
          {/* faixa escura discreta no alto, para o menu ler bem quando a seda clareia */}
          <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-[linear-gradient(180deg,rgba(10,24,16,.45)_0%,rgba(10,24,16,0)_100%)]" />
        </>
      }
    >
      <Reveal>
        <Kicker claro>{kicker}</Kicker>
      </Reveal>
      <Reveal delay={60}>
        <div className="mt-7">
          <FrasesRotativas frases={frases} />
        </div>
      </Reveal>
    </HeroPagina>
  );
}

/** Seção clara da página (branca ou névoa) — igual no PF e no PJ. */
function Secao({ children, nevoa = false }: { children: ReactNode; nevoa?: boolean }) {
  return <SecaoClara fundo={nevoa ? "nevoa" : "branco"}>{children}</SecaoClara>;
}

/** Dores em cartões (duas colunas). */
function DoresAbismo({ kicker, titulo, itens, escuro = false }: { kicker: string; titulo: string; itens: readonly string[]; escuro?: boolean }) {
  const { pj, cartao } = useCantos();
  return (
    <Secao>
      <Reveal>
        <Kicker>{kicker}</Kicker>
      </Reveal>
      <Reveal delay={80}>
        <Titulo className="mt-6 max-w-[18ch]">{titulo}</Titulo>
      </Reveal>
      <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
        {itens.map((d, i) => (
          <Reveal key={d} delay={i * 50} as="li">
            <div
              className={`h-full ${pj ? cartao : "rounded-[24px]"} px-7 py-6 text-[15.5px] font-light leading-relaxed ${
                pj
                  ? "bg-[#2F5A43] text-white/90"
                  : escuro
                    ? "bg-[#4F7A5C] text-white/90"
                    : "border border-[#26533C]/12 bg-[#F3F6F1] text-[#263120]/80"
              }`}
            >
              {d}
            </div>
          </Reveal>
        ))}
      </ul>
    </Secao>
  );
}

/** Um serviço completo: título e formato à esquerda; âncora e parágrafos à direita. */
function ServicoAbismo({ s, i, cta }: { s: ServicoNovo; i: number; cta: string }) {
  return (
    <Reveal delay={i * 60}>
      <article className={`grid gap-6 border-t border-[#263120]/12 py-10 md:grid-cols-[minmax(0,360px)_1fr] md:gap-12 md:py-12`}>
        <div>
          <h3 className={`${fonte} text-[26px] font-normal leading-snug tracking-[-0.02em] text-[#263120] md:text-[30px]`}>{s.titulo}</h3>
          <p className={`mt-4 text-[13px] leading-relaxed text-[#263120]/55`}>{s.formato}</p>
        </div>
        <div>
          <p className={`${serifa} text-[21px] leading-relaxed text-[#26533C] md:text-[24px]`}>{s.ancora}</p>
          <p className="mt-5 text-[15px] font-light leading-relaxed text-[#263120]/72 md:text-[16px]">{s.texto}</p>
          <div className="mt-7">
            <Pilula href={WHATSAPP_URL} tom="contorno">
              {cta}
            </Pilula>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ListaServicos({ kicker, titulo, itens, cta }: { kicker: string; titulo: string; itens: readonly ServicoNovo[]; cta: string }) {
  return (
    <Secao nevoa>
      <Reveal>
        <Kicker>{kicker}</Kicker>
      </Reveal>
      <Reveal delay={80}>
        <Titulo className="mt-6 max-w-[680px]">{titulo}</Titulo>
      </Reveal>
      <div className="mt-12">
        {itens.map((s, i) => (
          <ServicoAbismo key={s.titulo} s={s} i={i} cta={cta} />
        ))}
      </div>
    </Secao>
  );
}

/** Cartão de vidro sobre a foto (Sobre e Contato). */
function CartaoVidro({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`flex h-full flex-col rounded-[24px] border border-white/60 bg-white/80 p-7 text-[#1B2A1E] shadow-[0_20px_50px_-30px_rgba(27,42,30,.6)] backdrop-blur-md md:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

const rotulo = "text-[12px] font-medium uppercase tracking-[0.16em]";

/** Perguntas frequentes (sanfona): título à esquerda, perguntas à direita no computador. */
function PerguntasFrequentes({ itens, onQuiz, quizHref }: { itens: readonly PerguntaFaq[]; onQuiz?: () => void; quizHref?: string }) {
  const { botao } = useCantos();
  return (
    <Secao>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <Titulo className="lg:sticky lg:top-32">Perguntas frequentes</Titulo>
        </Reveal>
        <div className="border-b border-[#263120]/12">
          {itens.map((q, i) => (
            <Reveal key={q.pergunta} delay={i * 40}>
              <details className="group border-t border-[#263120]/12" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <span className={`${fonte} text-[19px] font-normal leading-snug tracking-[-0.015em] text-[#263120] md:text-[21px]`}>{q.pergunta}</span>
                  <span
                    aria-hidden="true"
                    className={`grid h-9 w-9 shrink-0 place-items-center ${botao} border border-[#263120]/25 text-[18px] leading-none text-[#26533C]`}
                  >
                    <span className="transition-transform duration-300 group-open:rotate-45">+</span>
                  </span>
                </summary>
                <div className="pb-7 pr-2 md:pr-14">
                  <p className="text-[15.5px] font-light leading-relaxed text-[#263120]/75 md:text-[16px]">{q.resposta}</p>
                  {q.ctas && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {q.ctas.map((c, k) =>
                        c.acao === "quiz" ? (
                          <Pilula key={c.rotulo} href={onQuiz ? undefined : quizHref} onClick={onQuiz} tom={k === 0 ? "escuro" : "contorno"}>
                            {c.rotulo}
                          </Pilula>
                        ) : (
                          <Pilula key={c.rotulo} href={WHATSAPP_URL} tom={k === 0 ? "escuro" : "contorno"}>
                            {c.rotulo}
                          </Pilula>
                        ),
                      )}
                    </div>
                  )}
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </Secao>
  );
}

/* ============================= PARA VOCÊ ============================= */

export function ParaVoceAbismo() {
  const [quizAberto, setQuizAberto] = useState(false);
  return (
    <>
      <AberturaAbismo
        kicker="Para você"
        frases={V2_COPY.paraVoce.frases}
        texto={PAGINAS.pf.lead}
        cta={V2_COPY.contato.cpfCta}
        onCta={() => setQuizAberto(true)}
        paleta={SEDA_PF}
      />
      <DoresAbismo kicker={HOME.pratica.kicker} titulo={HOME.pratica.titulo} itens={HOME.pratica.cpf} />
      {/* depoimento de constelação com a foto das cartas que a Carol usa na constelação */}
      <DepoimentoAbismo
        depoimento={PAGINAS.pf.depoimentoComFoto}
        image={cartasConstelacao.url}
        alt="Mãos da Carol segurando as cartas usadas na constelação familiar"
      />
      <ListaServicos kicker="Serviços" titulo="Processos no seu ritmo" itens={PAGINAS.pf.servicos} cta={PAGINAS.pf.servicosCta} />
      <DepoimentoAbismo depoimento={PAGINAS.pf.depoimento} />
      <PerguntasFrequentes itens={FAQ_PF} onQuiz={() => setQuizAberto(true)} />
      <QuizModal open={quizAberto} onClose={() => setQuizAberto(false)} />
    </>
  );
}

/* ============================= PARA EMPRESAS ============================= */

export function ParaEmpresasAbismo() {
  return (
    <>
      <AberturaAbismo
        kicker="Para empresas"
        frases={V2_COPY.paraEmpresas.frases}
        texto={PAGINAS.pj.lead}
        cta={V2_COPY.contato.cnpjCta}
        ctaHref={QUIZ_CNPJ_URL}
        paleta={SEDA_PJ}
      />
      <DoresAbismo kicker={HOME.pratica.kicker} titulo={HOME.pratica.titulo} itens={HOME.pratica.cnpj} escuro />
      <VualaAbismo depoimento={DEPOIMENTOS_VUALA[1]} image={fotoEmpresa1.url} alt="Carol Milhomens em palestra sobre o ciclo da comunicação" />
      <ListaServicos kicker="Serviços" titulo="Formatos de trabalho" itens={PAGINAS.pj.servicos} cta={PAGINAS.pj.servicosCta} />
      <VualaAbismo depoimento={DEPOIMENTOS_VUALA[0]} image={fotoEmpresa2.url} alt="Carol Milhomens falando ao microfone durante um encontro" fotoDireita />
      <PerguntasFrequentes itens={FAQ_PJ} quizHref={QUIZ_CNPJ_URL} />
    </>
  );
}

/* ============================= SISTEMA ORI ============================= */


/** "Na prática": no computador, caixa ao lado do texto; no celular, caixinha que abre ao tocar. */
function NaPratica({ texto }: { texto: string }) {
  const { cartao } = useCantos();
  return (
    <>
      <aside className={`hidden h-fit ${cartao} border border-[#26533C]/18 bg-white/70 p-6 lg:block`}>
        <span className={`${serifa} text-[22px] text-[#26533C]`}>Na prática</span>
        <p className="mt-3 text-[14.5px] font-light leading-relaxed text-[#263120]/78">{texto}</p>
      </aside>
      <details className={`group ${cartao} border border-[#26533C]/18 bg-white/70 lg:hidden`}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
          <span className={`${serifa} text-[21px] text-[#26533C]`}>Na prática</span>
          <span aria-hidden="true" className="text-[20px] leading-none text-[#26533C] transition-transform duration-300 group-open:rotate-45">
            +
          </span>
        </summary>
        <p className="px-5 pb-5 text-[14.5px] font-light leading-relaxed text-[#263120]/78">{texto}</p>
      </details>
    </>
  );
}

function ListaGanhos({ g, escuro = false }: { g: { rotulo: string; intro: string; itens: readonly string[] }; escuro?: boolean }) {
  const { cartao } = useCantos();
  return (
    <div className={`h-full ${cartao} p-8 md:p-10 ${escuro ? "bg-[#717d5f] text-white" : "border border-[#26533C]/12 bg-white text-[#263120]"}`}>
      <span className={`${rotulo} ${escuro ? "text-white/75" : "text-[#26533C]/70"}`}>{g.rotulo}</span>
      <p className={`${serifa} mt-5 text-[24px] ${escuro ? "text-white" : "text-[#26533C]"}`}>{g.intro}</p>
      <ol className="mt-4">
        {g.itens.map((t, i) => (
          <li key={t} className={`flex items-baseline gap-4 border-b py-4 last:border-b-0 ${escuro ? "border-white/20" : "border-[#263120]/10"}`}>
            <span className={`${serifa} w-6 shrink-0 text-[20px] ${escuro ? "text-white/70" : "text-[#26533C]/70"}`}>{i + 1}</span>
            <span className={`text-[15.5px] font-light leading-relaxed ${escuro ? "text-white/92" : "text-[#263120]/80"}`}>{t}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function OriAbismo() {
  const [quizAberto, setQuizAberto] = useState(false);
  const o = SISTEMA_ORI;
  return (
    <>
      {/* 1ª dobra: título e frase à esquerda; "o mesmo método…" ao lado, como nas páginas Para você / Para empresas */}
      <HeroPagina
        fundo={<FundoSeda paleta={SEDA_ORI} />}
        lado={
          <Reveal delay={180}>
            <div className="rounded-[28px] border border-white/10 bg-[rgba(10,24,16,.38)] p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,.6)] backdrop-blur-md md:p-8">
              <p className={`text-[#F0F1EB]/90 ${lead}`}>{o.abertura.texto}</p>
              <p className={`${serifa} mt-4 text-[22px] leading-snug text-[#C9DCC4] md:text-[24px]`}>{o.abertura.fecho}</p>
            </div>
          </Reveal>
        }
      >
        <Reveal>
          <Kicker claro>{o.abertura.kicker}</Kicker>
        </Reveal>
        <Reveal delay={60}>
          <TituloPagina className="mt-7">{o.abertura.titulo}</TituloPagina>
        </Reveal>
        <Reveal delay={140}>
          <p className={`${serifa} mt-6 max-w-[26ch] text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.2] text-[#F0F1EB]/92`}>{o.abertura.frase}</p>
        </Reveal>
      </HeroPagina>

      {/* 2ª dobra: os três movimentos, com o "Na prática" fora do corpo do texto */}
      <SecaoClara>
        <Reveal>
          <Titulo>{o.metodo.titulo}</Titulo>
        </Reveal>
        <div className="mt-12 space-y-6 md:mt-16">
          {o.metodo.eixos.map((e, i) => (
            <Reveal key={e.letra} delay={i * 80}>
              <article className="grid gap-6 rounded-[28px] border border-[#26533C]/15 bg-[#E6EEE2] p-7 md:grid-cols-[minmax(0,160px)_1fr] md:gap-10 md:p-10 lg:grid-cols-[minmax(0,160px)_1fr_minmax(0,280px)]">
                <div>
                  <span className={`${serifa} block text-[72px] leading-none text-[#26533C] md:text-[88px]`}>{e.letra}</span>
                  <span className={`${rotulo} mt-3 block text-[#26533C]`}>{e.nome}</span>
                </div>
                <div>
                  <h3 className={`${fonte} max-w-[32ch] text-[23px] font-normal leading-snug tracking-[-0.02em] text-[#263120] md:text-[27px]`}>{e.pergunta}</h3>
                  <p className="mt-5 text-[15.5px] font-light leading-relaxed text-[#263120]/75 md:text-[16.5px]">{e.texto}</p>
                  <div className="mt-7 border-l-2 border-[#26533C]/40 pl-5">
                    <p className="text-[15px] font-light leading-relaxed text-[#263120]/55 md:text-[16px]">{e.antes}</p>
                    <p className={`${serifa} mt-1 text-[20px] leading-snug text-[#26533C] md:text-[23px]`}>{e.agora}</p>
                  </div>
                </div>
                <div className="md:col-span-2 lg:col-span-1">
                  <NaPratica texto={e.pratica} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </SecaoClara>

      {/* 3ª dobra: depoimento */}
      <DepoimentoAbismo depoimento={o.depoimento} />

      {/* 4ª dobra: ganhos separados para você e para a empresa */}
      <SecaoClara fundo="nevoa">
        <Reveal>
          <Titulo>{o.ganhos.titulo}</Titulo>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <ListaGanhos g={o.ganhos.pf} />
          </Reveal>
          <Reveal delay={100} className="h-full">
            <ListaGanhos g={o.ganhos.pj} escuro />
          </Reveal>
        </div>
      </SecaoClara>

      {/* 5ª dobra: diferencial em destaque — bege, para quebrar a sequência de verdes */}
      <section className="bg-[#F3EBD0] px-5 py-24 text-[#263120] sm:px-10 md:py-36 lg:px-14">
        <div className="mx-auto max-w-[1000px] text-center">
          <Reveal>
            <span aria-hidden="true" className="mx-auto block h-px w-16 bg-[#C1B48A]" />
          </Reveal>
          <Reveal delay={80}>
            <h2 className={`${fonte} mt-10 text-[clamp(2.3rem,6vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]`}>{o.diferencial.titulo}</h2>
          </Reveal>
          <Reveal delay={160}>
            <p className={`mx-auto mt-8 max-w-[34rem] text-[#263120]/75 ${lead}`}>{o.diferencial.texto}</p>
          </Reveal>
          <Reveal delay={220}>
            <p className={`${serifa} mt-6 text-[clamp(1.6rem,3vw,2.4rem)] leading-snug text-[#26533C]`}>{o.diferencial.fecho}</p>
          </Reveal>
        </div>
      </section>

      {/* 6ª dobra: fechamento com os dois caminhos */}
      <PainelAbismo imagem="/img/abismo-sem-homem.webp">
        <div className="text-center">
          <Reveal>
            <h2 className={`${fonte} text-[clamp(2.2rem,5.4vw,4.2rem)] font-light leading-[1.04] tracking-[-0.04em]`}>{o.fechamento.titulo}</h2>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-[920px] gap-4 text-left md:grid-cols-2 md:gap-5">
            {[
              { ...o.fechamento.pf, quizHref: undefined, onQuiz: () => setQuizAberto(true) },
              { ...o.fechamento.pj, quizHref: QUIZ_CNPJ_URL, onQuiz: undefined },
            ].map((c, i) => (
              <Reveal key={c.rotulo} delay={120 + i * 100} className="h-full">
                <div className="flex h-full flex-col rounded-[24px] border border-white/60 bg-white/80 p-6 text-[#1B2A1E] shadow-[0_20px_50px_-30px_rgba(27,42,30,.6)] backdrop-blur-md md:p-7">
                  <span className={`${rotulo} text-[#26533C]/70`}>{c.rotulo}</span>
                  <div className="mt-5 flex flex-col items-start gap-3">
                    <Pilula href={c.quizHref} onClick={c.onQuiz}>
                      {c.quiz}
                    </Pilula>
                    <Pilula href={WHATSAPP_URL} tom="contorno">
                      {c.whatsapp}
                    </Pilula>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </PainelAbismo>
      <QuizModal open={quizAberto} onClose={() => setQuizAberto(false)} />
    </>
  );
}

/* ============================= SOBRE ============================= */

export function SobreAbismo() {
  return (
    <>
      <HeroPagina
        fundo={<FundoSeda paleta={SEDA_ORI} />}
        extra={
          <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_auto_1.2fr] md:items-center md:gap-5">
            {[NOME[0], NOME[1]].map((n, i) => (
              <div key={n.palavra} className="contents">
                <Reveal delay={i * 90} className="h-full">
                  <CartaoVidro>
                    <span className={`${fonte} text-[40px] font-normal uppercase tracking-[-0.02em] text-[#26533C] md:text-[48px]`}>{n.palavra}</span>
                    <p className="mt-3 text-[15px] font-light leading-relaxed text-[#1B2A1E]/80">{n.texto}</p>
                  </CartaoVidro>
                </Reveal>
                <span aria-hidden="true" className={`${serifa} text-center text-[44px] leading-none text-[#F0F1EB]/80`}>
                  {i === 0 ? "+" : "="}
                </span>
              </div>
            ))}
            <Reveal delay={180} className="h-full">
              <div className="flex h-full items-center rounded-[24px] bg-[#26533C] p-7 md:p-8">
                <p className="text-[16px] font-light leading-relaxed text-[#F0F1EB]/92 md:text-[18px]">{NOME[2].texto}</p>
              </div>
            </Reveal>
          </div>
        }
      >
        <div className="flex items-center gap-6">
          <img src={logoAsset.url} alt="" aria-hidden="true" className="h-16 w-16 rounded-full object-cover ring-1 ring-[#F0F1EB]/25 md:h-20 md:w-20" />
          <TituloPagina>Casa Orí</TituloPagina>
        </div>
      </HeroPagina>

      <SecaoClara>
        <Reveal>
          <Kicker>Como é o método</Kicker>
        </Reveal>
        <Reveal delay={80}>
          <Titulo className="mt-6">Quatro pilares</Titulo>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {PILARES.map((p, i) => (
            <Reveal key={p.titulo} delay={i * 70} className="h-full">
              <div className="h-full rounded-[28px] border border-[#26533C]/15 bg-[#E6EEE2] p-8 md:p-10">
                <h3 className={`${fonte} text-[22px] font-normal leading-snug tracking-[-0.02em] text-[#263120] md:text-[24px]`}>{p.titulo}</h3>
                <p className="mt-4 text-[15px] font-light leading-relaxed text-[#263120]/72">{p.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SecaoClara>

      <section className="bg-[#26533C] px-5 py-20 text-[#F0F1EB] sm:px-10 md:py-28 lg:px-14">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
          <div>
            <Reveal>
              <Kicker claro>{CAROL.titulo}</Kicker>
            </Reveal>
            <Reveal delay={80}>
              <Titulo claro className="mt-6">
                {CAROL.nome}
              </Titulo>
            </Reveal>
            <Reveal delay={140}>
              <p className={`${serifa} mt-6 max-w-[34rem] text-[21px] leading-relaxed text-[#C9DCC4] md:text-[24px]`}>{V2_COPY.sobre.especialidade}</p>
            </Reveal>
            {/* é a fala da Carol, em primeira pessoa: o relato inteiro entre aspas */}
            {V2_COPY.sobre.bio.map((p, i, todos) => (
              <Reveal key={p} delay={200 + i * 60}>
                <p className="mt-5 max-w-[36rem] text-[15.5px] font-light leading-relaxed text-[#F0F1EB]/78 md:text-[16.5px]">
                  {i === 0 && <span aria-hidden="true" className={`${serifa} mr-1 text-[1.5em] leading-none text-[#C9DCC4]`}>“</span>}
                  {p}
                  {i === todos.length - 1 && <span aria-hidden="true" className={`${serifa} ml-1 text-[1.5em] leading-none text-[#C9DCC4]`}>”</span>}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={160}>
            <div className="mx-auto max-w-[480px] overflow-hidden rounded-[32px]">
              <img src={carolLaptop.url} alt="Carol Milhomens trabalhando na Casa Orí" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <SecaoClara fundo="nevoa">
        <Reveal>
          <Titulo>Antes de começar</Titulo>
        </Reveal>
        <div className="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-2">
          {PREMISSAS.map((p, i) => (
            <Reveal key={p.titulo} delay={i * 50}>
              <div className="h-full border-t border-[#263120]/15 py-7">
                <h3 className={`${fonte} text-[21px] font-normal leading-snug tracking-[-0.015em] text-[#263120]`}>{p.titulo}</h3>
                <p className="mt-3 text-[15px] font-light leading-relaxed text-[#263120]/72">{p.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SecaoClara>

      <DepoimentoAbismo depoimento={DEPOIMENTOS[2]} />

      <PodcastInstagram />

      <PainelAbismo imagem="/img/abismo-sem-homem.webp">
        <div className="text-center">
          <Reveal>
            <Kicker claro>O desconforto da mudança</Kicker>
          </Reveal>
          <Reveal delay={120}>
            <p className={`${fonte} mx-auto mt-7 max-w-[18ch] text-[clamp(2.2rem,5.4vw,4.2rem)] font-light leading-[1.04] tracking-[-0.04em]`}>Qual desconforto você escolhe?</p>
          </Reveal>
          <Reveal delay={170}>
            <p className={`mx-auto mt-6 max-w-[42ch] text-[#F0F1EB]/75 ${lead}`}>
              O que já te acompanha há tanto tempo,{" "}
              <span className={`${serifa} text-[1.15em] text-[#F0F1EB]`}>ou o que te leva à mudança que você busca?</span>
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-10 flex justify-center">
              <Pilula href={WHATSAPP_URL} tom="claro">
                {V2_COPY.sobre.cta}
              </Pilula>
            </div>
          </Reveal>
        </div>
      </PainelAbismo>
    </>
  );
}

/* ============================= CONTATO ============================= */

export function ContatoAbismo() {
  return (
    <>
      <HeroPagina
        fundo={<FundoSeda paleta={SEDA_ORI} />}
        extra={
          <div className="grid gap-4 md:grid-cols-2 md:gap-5">
            <Reveal delay={160} className="h-full">
              <CartaoVidro>
                <span className={`${rotulo} text-[#26533C]/70`}>Para você</span>
                <p className="mt-4 flex-1 text-[16px] font-light leading-relaxed text-[#1B2A1E]/80">{V2_COPY.contato.cpfTexto}</p>
                <div className="mt-7">
                  <Pilula href={QUIZ_CPF_URL}>{V2_COPY.contato.cpfCta}</Pilula>
                </div>
              </CartaoVidro>
            </Reveal>
            <Reveal delay={240} className="h-full">
              <CartaoVidro>
                <span className={`${rotulo} text-[#26533C]/70`}>Para sua empresa</span>
                <p className="mt-4 flex-1 text-[16px] font-light leading-relaxed text-[#1B2A1E]/80">{V2_COPY.contato.cnpjTexto}</p>
                <div className="mt-7">
                  <Pilula href={QUIZ_CNPJ_URL}>{V2_COPY.contato.cnpjCta}</Pilula>
                </div>
              </CartaoVidro>
            </Reveal>
          </div>
        }
      >
        <Reveal>
          <Kicker claro>Contato</Kicker>
        </Reveal>
        <Reveal delay={60}>
          <TituloPagina className="mt-7 max-w-[16ch]">{V2_COPY.contato.titulo}</TituloPagina>
        </Reveal>
        <Reveal delay={160}>
          <p className={`mt-7 max-w-[36rem] text-[#F0F1EB]/80 ${lead}`}>{V2_COPY.contato.texto}</p>
        </Reveal>
      </HeroPagina>

      <section className="bg-[#26533C] px-5 py-20 text-[#F0F1EB] sm:px-10 md:py-28 lg:px-14">
        <div className="mx-auto grid max-w-[1300px] items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <Reveal>
              <Titulo claro>Fale com a Carol</Titulo>
            </Reveal>
            <Reveal delay={100}>
              <p className={`mt-6 max-w-[30rem] text-[#F0F1EB]/80 ${lead}`}>{V2_COPY.contato.whatsapp}</p>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-8">
                <Pilula href={WHATSAPP_URL} tom="claro">
                  Falar no WhatsApp
                </Pilula>
              </div>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className={`${serifa} max-w-[16ch] text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.12] text-[#C9DCC4]`}>Profundidade para compreender. Direção para seguir.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
