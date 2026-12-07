/**
 * Fonte única dos textos do site.
 * Usado pelo tema editorial (/v2). Ao ajustar a copy, ajuste aqui.
 */

export const WHATSAPP_URL = "https://wa.me/556181149765";
// Por enquanto, todos os CTAs levam direto ao WhatsApp.
export const QUIZ_CPF_URL = "/quiz";
export const QUIZ_CNPJ_URL = "#quiz-empresa";
export const INSTAGRAM_URL = "https://instagram.com/suacasa.ori";
export const INSTAGRAM_HANDLE = "@suacasa.ori";
export const PODCAST_URL =
  "https://open.spotify.com/show/68NOAxNfohZSbC4edNFQzS";
export const PODCAST_EMBED_URL =
  "https://open.spotify.com/embed/show/68NOAxNfohZSbC4edNFQzS?utm_source=generator";


export const HERO = {
  kicker: "Terapia sistêmica · Constelação familiar · Empresas",
  titulo: "Algo está pesando,",
  tituloEm: "mas e o que ainda está invisível?",
  lead: "Casa Orí é um espaço de escuta atenta em Brasília, onde o que pesa encontra espaço e o que parecia confuso começa a ganhar direção.",
  ctaCpf: "Quero entender o que está acontecendo",
  ctaCnpj: "Sou líder e quero falar sobre minha equipe",
};

export const EXPLICACAO = {
  titulo: "O que você consegue ver é apenas",
  tituloEm: "uma parte do problema.",
  meio: "Mas ela não conta a história toda.",
  fim: "Enquanto você tenta resolver só essa parte, uma outra continua influenciando a situação.",
};

export const DORES_CPF = [
  "Sabe que precisa tomar uma decisão, mas continua adiando.",
  "Evita conversas difíceis, mesmo sabendo que o problema só vai aumentar.",
  "Percebe que vive situações parecidas, mas não consegue sair desse ciclo repetitivo.",
  "Sente um vazio que não consegue explicar.",
  "Tem dificuldade de dizer “não”, mesmo quando isso te sobrecarrega.",
  "Vive relações difíceis e não consegue mudar a forma como lida com elas.",
  "Coloca as necessidades dos outros em primeiro lugar e tem dificuldade de priorizar as suas.",
];

export const DORES_CNPJ = [
  "Percebe que tudo depende de você e a equipe não consegue caminhar sozinha.",
  "Precisa repetir as mesmas orientações várias vezes, mas elas continuam não acontecendo.",
  "Resolve um problema e, pouco tempo depois, outro muito parecido aparece novamente.",
  "Passa mais tempo apagando incêndios do que pensando no crescimento da empresa.",
  "Investe tempo e energia para melhorar a equipe, mas as mudanças não se sustentam.",
  "Percebe que, mesmo dizendo a mesma coisa, cada pessoa entende de um jeito diferente.",
  "Tem dificuldade de entender o que está por trás dos comportamentos da equipe.",
];

export type Eixo = {
  letra: string;
  nome: string;
  titulo: string;
  tensao: string;
  texto: string;
  citacao: string;
};

export const EIXOS: Eixo[] = [
  {
    letra: "O",
    nome: "Observa",
    titulo: "Identificar o que está invisível.",
    tensao: "Enquanto isso continua invisível, o problema só muda de forma.",
    texto:
      "A investigação vai além do que você consegue enxergar sozinho. É o momento em que se passa a entender o que estava ali o tempo todo te atrapalhando, sem que você percebesse — pode ser um padrão que se repete, uma crença antiga ou um medo disfarçado. Nomear isso já muda a forma como você vê a situação inteira.",
    citacao: "Antes, você não via. Agora, não dá mais para não ver o que te trava.",
  },
  {
    letra: "R",
    nome: "Reorganiza",
    titulo: "Recolocar cada coisa no lugar.",
    tensao: "Com tudo fora de ordem, a mudança não tem como acontecer.",
    texto:
      "A reorganização vai além de só enxergar o invisível. É o momento em que as coisas realmente retomam seu lugar: papéis e responsabilidades se reposicionam, limites ficam mais claros, a forma de se comunicar se ajusta. Colocar cada coisa em seu lugar é o que tira a mudança do campo das ideias.",
    citacao:
      "Identificar e nomear é o início. Reorganizar é o que te tira do lugar incômodo de antes.",
  },
  {
    letra: "I",
    nome: "Integra",
    titulo: "Sustentar a mudança na prática.",
    tensao: "É isso que evita os dois extremos: desistir ou se perder em mil ações.",
    texto:
      "A integração é o momento de colocar em prática o que foi visto e reorganizado, ajustando o que não funcionar, sempre que necessário. O que realmente importa não é fazer tudo de uma vez, e sim o que cabe na sua rotina, hoje.",
    citacao:
      "Ver o que estava escondido. Colocar cada coisa no seu lugar. Fazer isso caber na sua rotina.",
  },
];

/** Eixos O / R / I na versão da dobra da home. */
export const EIXOS_HOME: Eixo[] = [
  {
    letra: "O",
    nome: "Observa",
    titulo: "O que ainda não está visível?",
    tensao:
      "Investigamos aquilo que ainda não foi percebido e continua influenciando a situação que trouxe você até aqui.",
    texto: "",
    citacao: "",
  },
  {
    letra: "R",
    nome: "Reorganiza",
    titulo: "O que muda quando essa outra parte se torna visível?",
    tensao:
      "Ajudamos você a reorganizar a forma como compreende essa situação e a construir novas possibilidades de ação.",
    texto: "",
    citacao: "",
  },
  {
    letra: "I",
    nome: "Integra",
    titulo: "E o que fazer a partir daqui?",
    tensao:
      "Acompanhamos e ajustamos essas mudanças à sua realidade para que elas aconteçam de forma consistente.",
    texto: "",
    citacao: "",
  },
];

export const DIFERENCIAIS = [
  "Não para na percepção, vai até a mudança acontecer na prática",
  "Acompanha sem criar dependência",
  "Respeita o ritmo de cada pessoa ou equipe, sem perder direção",
  "Funciona nos dois contextos — vida pessoal e empresa — com a mesma estrutura",
];

export const NA_VIDA = [
  "dificuldade de se comunicar",
  "sintoma que virou tão comum que você já nem estranha mais",
  "exaustão que não passa",
  "dificuldade de lidar com emoções específicas",
  "relações que sempre travam do mesmo jeito",
  "vida aparentemente completa, mas vazia por dentro",
  "insegurança de tomar decisões",
];

export const NAS_EMPRESAS = [
  "conflito que se repete sempre entre as mesmas pessoas",
  "feedback que mais critica do que resolve",
  "reuniões que terminam sem ninguém saber o que fazer depois",
  "liderança perdida sobre o que fazer com a equipe",
  "cultura de sempre culpar o outro",
  "informações que se perdem entre um setor e outro",
  "não conseguir delegar sem sentir que vai dar errado",
];

export const GANHOS = [
  "identificar o que antes estava mantendo os problemas no lugar",
  "conseguir se comunicar diferente em conversas conflituosas",
  "tomar melhores decisões considerando prós e contras que antes você não via",
  "sair de situações que antes pareciam sem saída",
  "sustentar mudanças adaptadas ao seu ritmo, na prática",
];

export type Servico = {
  titulo: string;
  formato: string;
  ancora: string;
  paragrafos: string[];
};

export const SERV_CPF: Servico[] = [
  {
    titulo: "Terapia Sistêmica",
    formato:
      "Acompanhamento contínuo · Presencial ou online · Sessões semanais ou quinzenais · 1 hora",
    ancora:
      "Para tudo aquilo que você já não aguenta mais carregar do mesmo jeito: o que pesa, o que trava, o que parece se repetir sem motivo aparente.",
    paragrafos: [
      "Cada sessão parte do que está acontecendo agora — uma relação difícil, uma decisão parada, aquela sensação de estar sobrecarregado. As mudanças são colocadas em prática na sua rotina entre uma sessão e outra, e ajustadas conforme as dificuldades vão aparecendo.",
    ],
  },
  {
    titulo: "Constelação Familiar",
    formato: "Atendimento pontual · Presencial ou online · Até 2h · Tema específico",
    ancora:
      "Para toda e qualquer situação que trava: um padrão que se repete, um sintoma que persiste sem explicação, um conflito com alguém que não se resolve.",
    paragrafos: [
      "Cada sessão investiga uma dessas situações por vez, a partir de uma representação guiada dela. Você enxerga a sua dor por um novo ângulo e sai com orientações práticas para levar essa mudança adiante no dia a dia.",
    ],
  },
  {
    titulo: "Vivências",
    formato:
      "Encontro em grupo · Presencial · Formato e duração definidos conforme o tema",
    ancora: "Um momento de desaceleração para sentir.",
    paragrafos: [
      "É um encontro dedicado a escuta, trocas e dinâmicas em grupo. É na experiência com o outro que a gente se enxerga, se entende e se reconhece melhor.",
    ],
  },
];

export const SERV_CNPJ: Servico[] = [
  {
    titulo: "Palestras",
    formato: "Presencial ou online · 1h a 1h30 · Para equipes e eventos corporativos",
    ancora:
      "Amplia a forma de olhar para desafios da liderança, da comunicação e das relações dentro das empresas.",
    paragrafos: [
      "Cada palestra é construída em torno de um tema escolhido com a empresa — liderança, comunicação assertiva, gestão de conflitos, inteligência emocional, entre outros — com exemplos do dia a dia daquele time. O objetivo não é esgotar o assunto, mas abrir a primeira camada dele. A partir daí, a empresa decide o quanto quer ir mais fundo.",
    ],
  },
  {
    titulo: "Encontro para Liderança",
    formato: "Presencial ou online · 4 horas · Para líderes e gestores",
    ancora: "Você é a sua empresa, ou você tem uma empresa?",
    paragrafos: [
      "Enquanto a sua identidade e a identidade da empresa forem a mesma coisa, delegar vira ameaça e qualquer crítica ao negócio vira crítica a você — porque, nesse ponto, defender a empresa é defender a si mesmo. O encontro trabalha essa separação, para que decisões deixem de ser sobre se proteger e passem a ser sobre o que a empresa realmente precisa para crescer.",
    ],
  },
  {
    titulo: "Liderança em Processo",
    formato: "Encontros semanais · Presencial · 3 meses · Para lideranças e gestores",
    ancora:
      "Não basta saber o que fazer, é preciso saber liderar as pessoas que fazem.",
    paragrafos: [
      "O programa combina conteúdo — tipos e estilos de liderança, comunicação assertiva, escuta, feedback, inteligência emocional, dentre outros — com acompanhamento da aplicação prática ao longo de alguns meses. Não é um treinamento pontual: é um acompanhamento para que as mudanças se sustentem dentro da empresa.",
    ],
  },
  {
    titulo: "Encontro de Comunicação",
    formato: "Presencial ou online · 4 horas · 5 a 20 pessoas",
    ancora: "Quando a comunicação falha, tudo falha junto.",
    paragrafos: [
      "O encontro parte do ciclo real da comunicação — quem fala, quem escuta e onde a maior parte dos ruídos nasce. Cada pessoa parte de um ponto de vista diferente, e é aí que a maioria dos mal-entendidos começa, dentro ou fora do trabalho. A equipe sai entendendo melhor esse ciclo, com exemplos do próprio dia a dia do time.",
    ],
  },

];

export const PILARES = [
  {
    titulo: "Atenção sem julgamento",
    texto:
      "Aqui, o que você traz não é avaliado como certo ou errado, bom ou ruim. Sua história é respeitada e recebida como é, sem precisar ser justificada.",
  },
  {
    titulo: "Profundidade acessível",
    texto:
      "Ir além do problema aparente não significa complicar. A explicação chega em uma linguagem clara para que você consiga entender e aplicar.",
  },
  {
    titulo: "Escuta com movimento",
    texto:
      "Falar sobre o que incomoda importa, mas não é onde o processo termina. A escuta aqui sempre aponta pra algo: um próximo passo, uma pergunta de reflexão, uma ação pra experimentar.",
  },
  {
    titulo: "Direção e autorresponsabilidade",
    texto: "A direção é dada. Colocá-la em prática é parte que cabe a você.",
  },
];

export const PREMISSAS = [
  {
    titulo: "Não existe fórmula pronta",
    texto:
      "Cada pessoa e cada equipe chega com uma história, um contexto e uma necessidade diferente. O caminho não é igual para todo mundo — ele é construído a partir do que você vive.",
  },
  {
    titulo: "Não se resolve tudo de uma vez",
    texto:
      "Alguns encontros são pontuais, mas mudanças mais consistentes acontecem com tempo, repetição e comprometimento com o processo.",
  },
  {
    titulo: "Ninguém resolve por você",
    texto:
      "Existe direção, acompanhamento e suporte. Mas a mudança não vem de fora. Ela acontece a partir do que você está disposto a olhar e sustentar.",
  },
  {
    titulo: "Só entender não resolve o problema",
    texto:
      "Ter consciência é importante, mas não suficiente. O que aparece precisa ganhar forma na prática — nas suas ações, decisões, na forma como você se posiciona e se comunica.",
  },
  {
    titulo: "Não é para te prender aqui",
    texto:
      "O acompanhamento existe para te ajudar a seguir em frente, não para criar dependência. O objetivo é que você desenvolva autonomia ao longo do processo.",
  },
  {
    titulo: "O que você vive hoje não começou agora",
    texto:
      "Muitas vezes, se conecta a padrões que vêm de antes — de uma história pessoal ou da cultura de uma empresa.",
  },
  {
    titulo: "Vai incomodar, e isso faz parte",
    texto:
      "Olhar para o que precisa ser visto pode incomodar. Mas aqui esse desconforto tem direção e faz parte do caminho da mudança.",
  },
];

export const NOME = [
  { palavra: "Casa", texto: "lugar — onde você pode ser você, sem precisar esconder nada." },
  { palavra: "Orí", texto: "cabeça, direção — aquilo que te guia." },
  {
    palavra: "=",
    texto:
      "A segurança de uma escuta atenta, onde o que pesa encontra espaço e o que parecia confuso começa a ganhar direção.",
  },
];

export const CAROL = {
  titulo: "Quem conduz",
  nome: "Carol Milhomens",
  paragrafos: [
    "Antes de fazer parte do meu trabalho, esse processo fez parte da minha vida.",
    "Durante muito tempo, eu também tentei resolver apenas a parte que conseguia enxergar. Foi vivendo esse processo que comecei a perceber que aquilo que aparecia não contava a história inteira.",
    "Essa busca acabou se transformando na minha forma de trabalhar e deu origem ao Sistema ORI, reunindo a minha vivência, os estudos e a prática profissional.",
    "Desde 2019, conduzo pessoas e empresas nesse mesmo processo: compreender o que realmente está acontecendo, investigar aquilo que ainda não está visível e construir novas possibilidades de ação.",
  ],
};

export const DEPOIMENTOS = [
  {
    texto:
      "À medida que nos ouve, Carol consegue organizar nossos pensamentos de forma tão clara que a raiz do problema rapidamente se torna evidente. Acolhe sem julgamentos, escuta com presença e conduz cada atendimento com paciência e sabedoria. A sensação é de que chegamos de um jeito e saímos completamente diferentes: mais leves e alinhados com nós mesmos.",
    autor: "Bruna Cruz",
    inicial: "B",
  },
  {
    texto:
      "Através do trabalho terapêutico da Carol, especialmente pelo meio da Constelação Familiar, pude vivenciar e compreender algo que jamais imaginaria. Descobri que eventos passados envolvendo mulheres da minha família afetaram profundamente minha vida, mesmo que eu não tivesse consciência disso. Com o auxílio da Carol, tive a oportunidade de olhar para essa situação, buscando aprender com ela e dar um novo significado. Hoje, consigo enxergar a importância da ordem e do equilíbrio familiar, reconhecendo como esses aspectos impactam todas as áreas da minha vida de forma significativa. Sou grata pela jornada transformadora que estamos trilhando juntas.",
    autor: "Juliana C.",
    inicial: "J",
  },
  {
    texto:
      "Eu já havia feito 2 Constelações Familiares com profissionais diferentes. Mas o seu trabalho me impressionou pela profundidade, pela abrangência e, principalmente, pelo resultado. Estou profundamente agradecida por seus esclarecimentos e deixo um pedido: por favor, continue seus estudos pois há muita gente pra você ajudar.",
    autor: "Marta F.",
    inicial: "M",
  },
  {
    texto:
      "Ter um atendimento com Carol é chegar pesando meia tonelada e sair leve igual uma pena. Carol nos mostra o que é preciso ter para levar a vida de forma mais leve. Resumindo, Carol é nosso segundo cérebro junto do seu novo espaço Orí que completa toda a cena.",
    autor: "Thiago C.",
    inicial: "T",
  },
];

/** Depoimentos reais da imersão de comunicação com a equipe da Vualá. */
export const DEPOIMENTOS_VUALA = [
  {
    paragrafos: [
      "A imersão foi ótima! Deu para aprender bastante de um jeito leve e dinâmico, e achei muito legal como tudo foi pensado para nossa realidade e nossas necessidades. Saímos com aprendizados que realmente fazem sentido para o nosso dia a dia e que podemos colocar em prática, tanto na comunicação entre a equipe quanto com os clientes.",
      "Só tenho elogios!! Foi uma experiência muito boa e vou adorar se tiver mais vezes.",
    ],
    autor: "Kelly",
    contexto: "da equipe Vualá",
    inicial: "K",
  },
  {
    paragrafos: [
      "A palestra com a Carol foi incrível! Mesmo ela estando palestrando para comunicadores, ela conseguiu abordar o conceito de comunicação de uma forma muito intencional e profunda, e isso enriqueceu ainda mais a nossa compreensão do tema.",
      "Ela foi extremamente didática, a palestra é muito mais uma conversa do que uma exposição. Ela agrega as nossas experiências e vivências com o roteiro dela e isso gera um conhecimento bem mais completo, e já dá pra notar as mudanças positivas no nosso time depois dessa experiência!",
    ],
    autor: "Douglas B.",
    contexto: "da equipe Vualá",
    inicial: "D",
  },
  {
    paragrafos: [
      "Gostei muito da palestra da Carol! Acredito que foi um momento de bastante aprendizado, em que foram abordados pontos muito importantes sobre a comunicação, principalmente no ambiente de trabalho. Acho que seria interessante termos mais momentos como esse, até para que a gente possa aplicar essas questões no dia a dia da agência. Também gostei muito da forma como tivemos espaço para falar, compartilhar nossas questões e a forma como me senti ouvida também.",
    ],
    autor: "Carla",
    contexto: "da equipe Vualá",
    inicial: "C",
  },
  {
    paragrafos: [
      "Gostei muito da palestra. Acho legal a forma como a Carol se posicionou, ouviu todos e fez com que todos se sentissem acolhidos. Acho que devemos melhorar nossa comunicação para construir pontes e fazer um melhor trabalho, assim como aprender mais a ouvir para que possamos ser instruídos para um trabalho de excelência. Sinto que estamos mais atentos a isso, na forma de transmitir a mensagem para que fique mais clara pra cada um, mantendo o respeito. Acho que seria legal uma outra.",
    ],
    autor: "Jacqueline",
    contexto: "da equipe Vualá",
    inicial: "J",
  },
  {
    paragrafos: [
      "Pra mim, foi uma experiência ótima! Acho que palestras como essa fazem a gente refletir não só sobre as coisas dentro do trabalho, mas também sobre nós mesmos e nossas atitudes.",
      "Acho muito válido ter momentos assim, que fazem a gente parar um pouco e pensar sobre coisas que às vezes passam despercebidas no dia a dia.",
    ],
    autor: "Karol",
    contexto: "da equipe Vualá",
    inicial: "K",
  },
];

export const CTA_FINAL = {
  cpf: {
    titulo: "Para você",
    texto:
      "Algo está pesando, se repetindo ou travando — e você quer entender o que está por trás disso.",
    cta: "Quero entender minha situação",
  },
  cnpj: {
    titulo: "Para você líder",
    texto:
      "A equipe não engrena, os conflitos se repetem e a comunicação trava os resultados.",
    cta: "Quero entender minha empresa",
  },
};

export const CONTATO = {
  kicker: "Contato",
  titulo: "O primeiro passo é entender o que está acontecendo.",
  lead: "Antes de escolher um serviço, vale entender melhor a sua situação. São poucas perguntas e, no fim, você recebe uma orientação sobre o caminho que faz mais sentido agora.",
  diretoTitulo: "Prefere falar direto com a Carol?",
  diretoTexto:
    "Se você já sabe o que precisa, ou simplesmente prefere conversar antes de responder qualquer coisa, o WhatsApp está aberto. Atendimentos presenciais em Brasília e online para todo o Brasil.",
  diretoCitacao: "Uma conversa já muda o ponto de partida.",
};

/** Copy aprovada especificamente para o tema editorial (/v2). */
export const V2_COPY = {
  home: {
    titulo: "Mas o que ainda está invisível?",
    subtitulo:
      "Enquanto você tenta resolver só essa parte, uma outra continua influenciando a situação. O que muda quando você começa a ver o problema por completo?",
    metodoTitulo: "O método continua o mesmo.",
    metodoTexto:
      "É o formato que muda de acordo com a sua necessidade ou da sua empresa.",
    ctaCpf: "Quero entender o que está acontecendo comigo",
    ctaCnpj: "Quero entender o que está acontecendo com a minha empresa",
    headline: "Entre o que você quis dizer e o que o outro entendeu existe um abismo.",
    headlineApoio: "A Casa Orí trabalha nele.",
    headlineServicos: [
      "Atendimentos terapêuticos para pessoas.",
      "Treinamentos de comunicação para líderes e empresas.",
    ],
    heroPergunta: [
      "Você tenta resolver só o que consegue ver.",
      "Mas o que ainda está invisível?",
    ],
    heroSequencia: [
      "Surge um problema",
      "Você tenta resolver",
      "Gasta tempo e energia",
      "O problema continua",
    ],
    heroLinhas: [
      "A Casa Orí ajuda pessoas e empresas a investigar o que ainda não foi percebido, mas continua influenciando comportamentos, relações e resultados.",
    ],
    ctaUnica: "Quero entender o que está acontecendo",
    doresTitulo: "Como isso costuma acontecer na prática?",
  },
  /** Abertura das abas, para quem chega direto nelas. */
  paraVoce: {
    frases: [
      "“Você nunca me escuta.”",
      "“Você entendeu tudo errado.”",
      "“Eu só tava brincando.”",
      "“Você tá exagerando.”",
      "“Já falei mil vezes, e nada muda.”",
      "“Pra mim era óbvio.”",
      "“Deixa pra lá.”",
      "“Eu penso em mil respostas depois que a conversa acaba.”",
    ],
    destaque:
      "Você tenta resolver só o que consegue ver. Mas o que ainda está invisível?",
    lead: "A Casa Orí te ajuda a investigar o que ainda não foi percebido, mas continua influenciando a sua vida, as suas relações e as suas decisões.",
    doresTitulo: "Como isso costuma acontecer na prática?",
  },
  paraEmpresas: {
    frases: [
      "“Eu já expliquei isso mil vezes.”",
      "“Eu pedi uma coisa e entregaram outra.”",
      "“Pra mim era óbvio.”",
      "“Eu falo e acham que é bronca.”",
      "“Ninguém me traz solução, só problema.”",
      "“Eu sempre sou o último a saber.”",
      "“Expliquei a proposta, o cliente disse ‘vou pensar’ e sumiu.”",
    ],
    destaque:
      "A empresa tenta resolver só o que consegue ver. Mas o que ainda está invisível?",
    lead: "A Casa Orí ajuda lideranças e equipes a investigar o que ainda não foi percebido, mas continua influenciando comportamentos, relações e resultados.",
    doresTitulo: "Como isso costuma acontecer na prática?",
    depoimentosKicker: "Para empresas",
    depoimentosTitulo: "O que a equipe da Vualá levou da imersão",
    depoimentosTexto:
      "Depoimentos de quem participou do encontro de comunicação que a Casa Orí conduziu dentro da empresa.",
  },
  podcast: {
    kicker: "Podcast",
    titulo: "Conversas da Casa Orí",
    texto:
      "Episódios sobre comportamento, comunicação e relações — para continuar a conversa fora das sessões.",
    cta: "Ouvir no Spotify",
  },
  instagram: {
    kicker: "Instagram",
    titulo: "Acompanhe o dia a dia",
    texto:
      "Reflexões curtas, bastidores dos atendimentos e avisos de encontros e vivências.",
    cta: "Seguir no Instagram",
  },
  servicos: {
    introducao:
      "Você já sabe que algo precisa mudar. Cada situação pede um caminho diferente. Por isso, o primeiro passo é sempre entender melhor o que está acontecendo, antes de decidirmos juntos por onde seguir.",
    cta: "Quero entender meu momento",
  },

  ori: {
    titulo: "Sistema ORI",
    fechamento:
      "A estrutura está aqui. O sistema ORI organiza o caminho e quem caminha é você.",
    cta: "Quero dar o primeiro passo",
  },
  sobre: {
    especialidade:
      "Especialista em Comunicação, Comportamento e Relações Humanas, criadora do Sistema ORI.",
    bio: [
      "Antes de fundar a Casa Orí, atuei por 4 anos com comunicação corporativa, passando por cerca de 20 empresas de diferentes portes e segmentos. Foi nesse caminho que percebi como comportamento, comunicação e história pessoal estão sempre conectados, mesmo dentro de uma empresa.",
      "Em paralelo, com a formação em Constelação Familiar, a combinação entre a prática em comunicação e o olhar sistêmico me abriu caminhos para começar a atender em 2019 e a abrir a Casa Orí em 2024. De lá pra cá, já foram mais de 900 atendimentos conduzidos. Foi essa prática que deu origem ao método que estrutura esse trabalho hoje — o Sistema ORI.",
    ],
    fechamento:
      "Qual desconforto você escolhe: o que já te acompanha há tanto tempo, ou o que te leva à mudança que você busca?",
    cta: "Quero essa mudança",
  },
  contato: {
    titulo: "Próximos passos",
    texto:
      "O primeiro passo é sempre olhar para o que está pedindo atenção. Sem precisar ter tudo entendido. Sem precisar ter todas as respostas. Só a disponibilidade de investigar. Para entendermos a sua situação e definirmos o melhor caminho, responda algumas perguntas rápidas.",
    cpfTexto: "Responder algumas perguntas me ajuda a entender o seu momento.",
    cpfCta: "Quero entender minha situação",
    cnpjTexto: "Algumas perguntas rápidas, pra gente entender o cenário do seu negócio.",
    cnpjCta: "Quero entender minha empresa",
    whatsapp:
      "Se você já sabe o que precisa e quer agendar direto, é só chamar no WhatsApp. Online ou presencial, conforme sua necessidade.",
  },
} as const;

/* =====================================================================
 * HOME — textos da revisão da Carol (correção do site, nov/2026).
 * Valem só para a home; as outras páginas continuam com os textos acima.
 * ===================================================================== */
export const HOME = {
  pratica: {
    kicker: "Talvez você reconheça esse abismo",
    titulo: "Como costuma acontecer na prática?",
    cpf: [
      "Acha que está sendo claro, mas o outro entende tudo ao contrário.",
      "Repete a mesma coisa mil vezes, e nada muda.",
      "Tenta explicar o que sente e ouve que está exagerando.",
      "Acha que foi educado, mas o outro recebe como ataque.",
      "Não entende como o outro não enxerga o que, para você, é tão óbvio.",
      "Cansa de explicar, deixa pra lá, mas continua se irritando porque nada muda.",
      "Diz sim quando queria dizer não, e o outro entende que está tudo bem.",
    ],
    cnpj: [
      "Comunica a estratégia, mas cada área executa uma versão diferente dela.",
      "Acha que é claro ao delegar, mas a entrega chega diferente do esperado.",
      "Deixa de dizer o que parece óbvio, e essa falha de comunicação vira retrabalho.",
      "Sai da reunião achando que todos estão de acordo, mas o combinado não sai do papel.",
      "Só fica sabendo dos problemas quando já viraram prejuízo.",
      "Acha que dá feedbacks assertivos, mas a equipe entende como cobrança.",
      "Explica o valor da proposta, mas o cliente só enxerga o preço.",
    ],
  },
  transicao: "O abismo não se resolve com esforço. Resolve-se com método.",
  metodo: {
    titulo: "Método Autoral",
    lateral: ["Um método, três movimentos.", "O contexto muda. A travessia, não."],
    eixos: [
      {
        letra: "O",
        nome: "Observa",
        pergunta: "O que existe nesse abismo?",
        texto:
          "Identificamos o que se perde entre o que você diz e o que o outro entende: os padrões que se repetem, o que você acredita estar comunicando e o que ainda não consegue enxergar do outro.",
      },
      {
        letra: "R",
        nome: "Reorganiza",
        pergunta: "O que muda na forma como você se entende, fala e escuta?",
        texto:
          "A partir do que foi identificado, reorganizamos com você a forma como interpreta, reage e se posiciona diante do outro para que a comunicação entre vocês aconteça de fato.",
      },
      {
        letra: "I",
        nome: "Integra",
        pergunta: "E como sustentar essa mudança no dia a dia?",
        texto:
          "A partir do que foi reorganizado, acompanhamos e adaptamos essas mudanças ao seu ritmo, até que se integrem à sua rotina e se sustentem na prática.",
      },
    ],
  },
  depoimentoLuana: {
    texto:
      "Carol tem uma sensibilidade anciã pra acolher, perceber e sentir o outro, além de possuir uma habilidade única quando o assunto é Comunicação. Conduz conversas desafiadoras com uma leveza que só ela tem e ensina apenas pela presença e exemplo.",
    autor: "Luana F.",
    inicial: "L",
  },
  quemConduz: [
    "Antes de se tornar o meu trabalho, esse abismo também fez parte da minha vida.",
    "Durante muito tempo, me esforcei para resolver o que se perdia entre mim e o outro. Mas foi vivendo isso que entendi que só esforço não bastava. Faltava entender o que estava acontecendo nesse abismo e um jeito de atravessá-lo.",
    "Essa busca virou a minha forma de trabalhar e deu origem ao Sistema ORI, que reúne a minha vivência, os estudos e a prática profissional.",
    "Desde 2019, conduzo pessoas e empresas nessa travessia, entendendo o que se perde entre elas e o outro para construir novas formas de se comunicar.",
  ],
  servicos: {
    lateral: "Do atendimento individual ao treinamento dentro das empresas, cada situação pede um caminho diferente.",
    cpf: [
      { titulo: "Terapia Sistêmica", texto: "Para organizar o que parece uma confusão só." },
      { titulo: "Constelação Familiar", texto: "Para o que afeta a sua vida sem você saber." },
      { titulo: "Vivência Guiada", texto: "Um momento para desacelerar e sentir." },
    ],
    cnpj: [
      { titulo: "Palestras", texto: "Para abrir a conversa que a empresa ainda não teve." },
      { titulo: "Encontro de Comunicação", texto: "Quando a comunicação falha, tudo falha junto." },
      { titulo: "Encontro para Liderança", texto: "Você é a sua empresa, ou você tem uma empresa?" },
      { titulo: "Liderança Aplicada", texto: "Não basta saber o que fazer, é preciso saber liderar as pessoas que fazem." },
    ],
  },
  depoimentoBruna: {
    texto:
      "Carol tem o dom de perceber, sentir e agir com uma sensibilidade única. Ela acolhe sem julgamentos, escuta com presença e conduz cada atendimento com muita paciência, respeito e sabedoria. No final, a sensação é de que chegamos de um jeito e saímos completamente diferentes: mais leves, conscientes e alinhados com nós mesmos.",
    autor: "Bruna C.",
    inicial: "B",
  },
  conversa: {
    titulo: "A conversa continua",
    instagram: {
      kicker: "Instagram",
      titulo: "Reflexões",
      texto: "Para enxergar o que passa despercebido na comunicação e nas relações.",
      cta: "Seguir no Instagram",
    },
    podcast: {
      kicker: "Podcast",
      titulo: "No Meio do Caminho",
      texto: "Conversas sobre comunicação, comportamento e relações.",
      cta: "Ouvir no Spotify",
    },
  },
  final: {
    titulo: "Comece a travessia",
    cpf: { titulo: "Para você", texto: "Já cansou de repetir a mesma coisa mil vezes, e nada mudar?", cta: "Quero resolver isso agora" },
    cnpj: {
      titulo: "Para sua empresa",
      texto: "Já cansou de ficar sabendo dos problemas só depois que viraram prejuízo?",
      cta: "Quero resolver isso na minha empresa",
    },
  },
} as const;
/* =====================================================================
 * PÁGINAS "PARA VOCÊ" E "PARA EMPRESAS" — revisão da Carol (nov/2026).
 * Serviços e depoimentos enviados por ela; topos e dores dos finais aprovados pelo Renan.
 * ===================================================================== */
export type ServicoNovo = { titulo: string; formato: string; ancora: string; texto: string };

export const PAGINAS = {
  pf: {
    lead: "Entre o que você diz e o que o outro entende, algo se perde. A Casa Orí te ajuda a enxergar o que existe nesse abismo e a encontrar outro jeito de se comunicar.",
    servicosCta: "Quero saber mais",
    servicos: [
      {
        titulo: "Terapia Sistêmica",
        formato: "Acompanhamento contínuo · Presencial ou online · Sessões semanais ou quinzenais · 1 hora · Atendimento particular",
        ancora: "Para organizar o que parece uma confusão só.",
        texto:
          "Em um processo contínuo, você traz tudo o que está pesando, como uma relação que desgastou, uma decisão que não consegue tomar, o excesso de autocobrança, a sensação de não dar mais conta e de não ver saída. Ao longo das sessões, identificamos as raízes de cada uma dessas situações e você passa a lidar com elas de outro jeito. As mudanças são colocadas em prática na sua rotina, entre uma sessão e outra, e ajustadas conforme as dificuldades aparecem.",
      },
      {
        titulo: "Constelação Familiar",
        formato: "Atendimento pontual · Presencial ou online · Até 2h · Tema específico · Atendimento particular",
        ancora: "Para o que afeta a sua vida sem você saber.",
        texto:
          "Em uma sessão pontual, você traz uma situação específica que até hoje não conseguiu mudar, como um sintoma no corpo que sempre volta, um trabalho que te faz duvidar da sua capacidade, relacionamentos que terminam sempre do mesmo jeito ou conflitos com a família que nunca se resolvem. Essa dificuldade de mudar pode ser explicada pela história da sua família, e é essa explicação que identificamos durante a sessão. A partir dela você sai com clareza do que fazer para seguir de outro jeito. Se houver outro tema, ele pode ser trabalhado em uma nova sessão.",
      },
      {
        titulo: "Vivência Guiada",
        formato: "Encontro em grupo · Presencial · Formato e duração definidos conforme o tema",
        ancora: "Um momento para desacelerar e sentir.",
        texto:
          "É um encontro de escuta, troca e dinâmicas em grupo, com um tema escolhido a cada vez. É na experiência com o outro que a gente se enxerga, se entende e se reconhece melhor.",
      },
    ] as ServicoNovo[],
    depoimentoComFoto: {
      texto:
        "Sempre tive vontade de constelar, porém batia um medo do que poderia vir. Foi quando conheci a Carol e tudo foi fluindo. Fiquei tão apaixonada que já constelei 3 vezes e a cada sessão percebo algo novo, uma nova barreira vencida, um novo ciclo se abrindo. Se eu falar que é fácil, estaria mentindo, mas com certeza foi uma das melhores decisões que tomei. Amadurecer e evoluir é duro, porém é gratificante ver as mudanças e, sem dúvida nenhuma, a Carol torna o processo mais calmo. Não sei como agradecer tanta orientação e carinho! Só sei que só grata ao universo por cruzar com a Carol nessa caminhada da vida.",
      autor: "Juliana S.",
      inicial: "J",
    },
    depoimento: {
      texto:
        "Eu queria que todas as pessoas do universo tivessem o atendimento da Carol! Sempre fugi da terapia e do enfrentamento do autoconhecimento, mas a Carol faz tudo ficar mais fácil e fluido. Desde o início das nossas sessões, fiquei impressionada com sua abordagem cuidadosa e integral, que vem promovendo meu bem-estar físico e emocional. Sua habilidade em combinar técnicas tradicionais com métodos holísticos e personalizados para cada paciente tem sido extremamente benéfico para mim. Carol, seu trabalho não tem sido fundamental só para meu bem-estar, também tem sido uma fonte de inspiração. Sou muito grata por tido a oportunidade de deixar você cuidar de mim e me ajudar nessa caminhada.",
      autor: "Marina L.",
      inicial: "M",
    },
    final: {
      titulo: "Para você",
      texto: "Já cansou de achar que está sendo claro e o outro entender tudo ao contrário?",
      cta: "Quero resolver isso agora",
    },
  },
  pj: {
    lead: "Entre o que a liderança comunica e o que a equipe executa, algo se perde. A Casa Orí ajuda a enxergar o que existe nesse abismo e a transformar a comunicação em resultado.",
    servicosCta: "Quero conversar sobre esse formato",
    servicos: [
      {
        titulo: "Palestras",
        formato: "Presencial ou online · 1h a 1h30 · Para equipes e eventos corporativos",
        ancora: "Para abrir a conversa que a empresa ainda não teve.",
        texto:
          "Cada palestra é construída em torno de um tema escolhido com a empresa, como liderança, comunicação assertiva, gestão de conflitos ou inteligência emocional, entre outros. Os exemplos vêm do dia a dia daquela equipe. O objetivo não é esgotar o assunto, mas abrir a primeira camada dele. A partir daí, a empresa decide o quanto quer ir mais fundo.",
      },
      {
        titulo: "Encontro de Comunicação",
        formato: "Presencial ou online · 4 horas · 5 a 20 pessoas",
        ancora: "Quando a comunicação falha, tudo falha junto.",
        texto:
          "Em um encontro de quatro horas, parte-se do ciclo da comunicação: quem fala, quem escuta e o que se perde entre os dois. Com dinâmicas e exemplos do próprio dia a dia da empresa, a equipe amplia a percepção sobre a forma como cada um comunica, escuta e interpreta.",
      },
      {
        titulo: "Encontro para Liderança",
        formato: "Presencial ou online · 4 horas · Para líderes e gestores",
        ancora: "Você é a sua empresa, ou você tem uma empresa?",
        texto:
          "Quando a sua identidade se confunde com a da empresa, delegar vira ameaça. Qualquer crítica ao negócio parece uma crítica a você. Defender a empresa passa a ser defender a si mesmo. O encontro trabalha essa separação. Com isso, as decisões deixam de ser sobre se proteger e passam a ser sobre o que a empresa realmente precisa para crescer.",
      },
      {
        titulo: "Liderança Aplicada",
        formato: "Encontros semanais de cerca de 2 horas · Presencial · 3 meses · Para lideranças e gestores",
        ancora: "Não basta saber o que fazer, é preciso saber liderar as pessoas que fazem.",
        texto:
          "O processo começa com um diagnóstico: uma conversa inicial para entender a realidade do negócio. Com base nela, o programa é adaptado à rotina e à dinâmica da empresa. Durante três meses, os temas de liderança e comunicação são trabalhados a partir de situações reais e aplicados no dia a dia, com acompanhamento e ajustes ao longo de todo o período. O programa busca que a liderança amplie a sua percepção e consiga dar continuidade ao que foi aplicado.",
      },
    ] as ServicoNovo[],
    final: {
      titulo: "Para sua empresa",
      texto: "Já cansou de sair da reunião com tudo combinado e ver nada sair do papel?",
      cta: "Quero resolver isso na minha empresa",
    },
  },
  rodape: "Terapia sistêmica, constelação familiar e treinamento de comunicação e liderança para equipes. Asa Sul, Brasília (DF) — presencial e online para todo o Brasil.",
};
/* =====================================================================
 * PERGUNTAS FREQUENTES (Para você / Para empresas) — textos da Carol (dez/2026).
 * ctas: "quiz" abre as perguntas iniciais; "whatsapp" leva ao WhatsApp.
 * ===================================================================== */
export type CtaFaq = { rotulo: string; acao: "quiz" | "whatsapp" };
export type PerguntaFaq = { pergunta: string; resposta: string; ctas?: CtaFaq[] };

export const FAQ_PF: PerguntaFaq[] = [
  {
    pergunta: "Como começar?",
    resposta:
      "Responda a algumas perguntas iniciais ou marque uma primeira sessão para entender em que momento está. A partir daí, indicamos o atendimento mais adequado.",
    ctas: [
      { rotulo: "Responder às perguntas", acao: "quiz" },
      { rotulo: "Marcar minha primeira sessão", acao: "whatsapp" },
    ],
  },
  {
    pergunta: "O que são as perguntas iniciais?",
    resposta:
      "São algumas perguntas para você perceber qual é o seu momento agora. Não é uma prova nem um diagnóstico, então pode responder sem pressão. Ao terminar, se tiver dúvidas ou quiser marcar a primeira sessão, é só chamar a gente pelo whatsapp.",
    ctas: [{ rotulo: "Responder às perguntas", acao: "quiz" }],
  },
  {
    pergunta: "Quanto custa?",
    resposta: "Cada sessão de Terapia Sistêmica custa R$ 300,00, e cada sessão de Constelação Familiar, R$ 675,00.",
  },
  {
    pergunta: "É presencial ou online?",
    resposta: "A Terapia Sistêmica e a Constelação Familiar podem ser presenciais e online. Já a Vivência Guiada é só presencial.",
  },
  { pergunta: "Aceitam convênio ou plano de saúde?", resposta: "Não aceitamos." },
  { pergunta: "Emitem nota fiscal?", resposta: "Sim, emitimos." },
  {
    pergunta: "Os atendimentos substituem acompanhamento médico?",
    resposta: "Não. Quando houver necessidade, o acompanhamento médico continua sendo importante.",
  },
];

export const FAQ_PJ: PerguntaFaq[] = [
  {
    pergunta: "Como começar?",
    resposta:
      "Responda a algumas perguntas ou agende uma conversa inicial para entender como a empresa está funcionando hoje. A partir daí, indicamos o serviço mais adequado para o que precisa ser resolvido.",
    ctas: [
      { rotulo: "Responder às perguntas", acao: "quiz" },
      { rotulo: "Marcar uma conversa inicial", acao: "whatsapp" },
    ],
  },
  {
    pergunta: "O que são as perguntas iniciais?",
    resposta:
      "São perguntas para você olhar os problemas da empresa a partir do seu papel de liderança. Se tiver dúvidas ou quiser uma proposta, é só chamar a gente pelo whatsapp.",
    ctas: [{ rotulo: "Responder às perguntas", acao: "quiz" }],
  },
  {
    pergunta: "Quanto custa?",
    resposta: "O valor depende do formato e é apresentado em uma proposta, depois da conversa inicial.",
  },
  {
    pergunta: "É presencial ou online?",
    resposta: "As palestras e os encontros podem ser presenciais e online. Já a Liderança Aplicada é só presencial.",
  },
  { pergunta: "Emitem nota fiscal?", resposta: "Sim, emitimos." },
  {
    pergunta: "O conteúdo é pronto ou feito para a minha empresa?",
    resposta:
      "Feito para a sua empresa. Os temas e os exemplos são definidos a partir da realidade que você apresenta na conversa inicial.",
  },
];

/* =====================================================================
 * PÁGINA SISTEMA ORI — textos da Carol (dez/2026).
 * ===================================================================== */
export const SISTEMA_ORI = {
  abertura: {
    kicker: "Método autoral",
    titulo: "Sistema ORI",
    frase: "Um jeito de atravessar o abismo entre o que se diz e o que o outro entende.",
    texto: "O mesmo método conduz processos individuais e treinamentos dentro de empresas.",
    fecho: "O contexto muda. A travessia, não.",
  },
  metodo: {
    titulo: "Um método, três movimentos.",
    eixos: [
      {
        letra: "O",
        nome: "Observa",
        pergunta: "O que existe nesse abismo?",
        texto:
          "Identificamos o que se perde entre o que você diz e o que o outro entende: os padrões que se repetem, o que você acredita estar comunicando e o que ainda não consegue enxergar do outro.",
        pratica:
          "Você achou que estava sendo claro, e o outro entendeu diferente. Aqui se descobre por que a mensagem não chegou da maneira esperada.",
        antes: "Antes, a mensagem se perdia sem você entender.",
        agora: "Agora, você descobre onde e por quê.",
      },
      {
        letra: "R",
        nome: "Reorganiza",
        pergunta: "O que muda na forma como você se entende, fala e escuta?",
        texto:
          "A partir do que foi identificado, reorganizamos com você a forma como interpreta, reage e se posiciona diante do outro para que a comunicação entre vocês aconteça de fato.",
        pratica:
          "Agora que descobriu por que a mensagem não chegou, você passa a ter mais consciência do que precisa ser dito e de como dizer, para que ela seja recebida por inteiro.",
        antes: "Antes, a mensagem saía de um jeito e chegava de outro.",
        agora: "Agora, você aprende a fazê-la chegar inteira.",
      },
      {
        letra: "I",
        nome: "Integra",
        pergunta: "E como sustentar essa mudança no dia a dia?",
        texto:
          "A partir do que foi reorganizado, acompanhamos e adaptamos essas mudanças ao seu ritmo, até que se integrem à sua rotina e se sustentem na prática.",
        pratica:
          "Com mais consciência do que dizer e de como dizer, você aplica essas mudanças na sua rotina, e o que não funcionar vai sendo ajustado.",
        antes: "Antes, a mudança era só uma tentativa.",
        agora: "Agora, passa a fazer parte da sua rotina.",
      },
    ],
  },
  depoimento: {
    texto:
      "À medida que a Carol nos ouve, ela consegue organizar nossos pensamentos de uma forma tão clara que a raiz do problema rapidamente se torna evidente. A partir daí, conduz todo o processo com leveza e naturalidade, ajudando a ressignificar e resolver questões de maneira profunda.",
    autor: "Bruna C.",
    inicial: "B",
  },
  ganhos: {
    titulo: "O que muda na travessia",
    pf: {
      rotulo: "Para você",
      intro: "Você passa a:",
      itens: [
        "Entender o que está por trás do que sente e do jeito como reage.",
        "Dizer o que sente com mais segurança, sem depender da aprovação do outro.",
        "Expressar o que precisa sem precisar atacar o outro.",
        "Reconhecer os próprios limites e comunicá-los melhor.",
        "Entender o ponto de vista do outro sem precisar abrir mão do seu.",
      ],
    },
    pj: {
      rotulo: "Para sua empresa",
      intro: "Quem lidera passa a:",
      itens: [
        "Perceber o que parece óbvio e ainda não foi dito.",
        "Delegar deixando claro o que espera.",
        "Sair da reunião com cada um sabendo a sua parte.",
        "Abrir espaço para a equipe trazer os problemas a tempo.",
        "Ajustar a forma do feedback sem perder o que precisa ser dito.",
      ],
    },
  },
  diferencial: {
    titulo: "Aqui, você não é mais um.",
    texto: "Primeiro, observamos a sua realidade. Só depois, propomos o que mudar.",
    fecho: "O método serve à sua travessia.",
  },
  fechamento: {
    titulo: "Escolha por onde começar.",
    pf: { rotulo: "Para você", quiz: "Responder às perguntas", whatsapp: "Marcar minha primeira sessão" },
    pj: { rotulo: "Para sua empresa", quiz: "Responder às perguntas", whatsapp: "Marcar uma conversa inicial" },
  },
} as const;
