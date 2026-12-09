/**
 * Conteúdo editável do site.
 * Troque textos, contato e horários aqui. O restante da página lê este arquivo.
 *
 * Contato, endereço e relatos abaixo são fictícios. Substitua antes de publicar.
 */
export const studio = {
  name: 'Hasura Tattoo',
  city: 'Itatiba, SP',
  founded: 2019,
  tagline: 'Tatuagem autoral, desenhada com você.',
  phoneDisplay: '(11) 90000-0000',
  whatsapp: '5511900000000',
  email: 'contato@hasuratattoo.com',
  address: {
    street: 'Rua do Traço, 48',
    neighborhood: 'Vila do Ateliê',
    city: 'Itatiba',
    state: 'SP',
    postalCode: '13250-480',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Itatiba+SP',
  mapsEmbed: 'https://maps.google.com/maps?q=Itatiba+SP&z=13&output=embed',
  hours: [
    { day: 'Segunda', time: '10h–18h' },
    { day: 'Terça', time: '10h–18h' },
    { day: 'Quarta', time: '10h–18h' },
    { day: 'Quinta', time: '10h–18h' },
    { day: 'Sexta', time: '10h–18h' },
    { day: 'Sábado', time: '10h–14h' },
    { day: 'Domingo', time: 'Fechado' },
  ],
  nav: [
    { href: '#estudio', label: 'Estúdio' },
    { href: '#estilos', label: 'Estilos' },
    { href: '#artista', label: 'Artista' },
    { href: '#projeto', label: 'Orçamento' },
    { href: '#cuidados', label: 'Cuidados' },
    { href: '#visita', label: 'Visita' },
  ],
  about: [
    'A Hasura Tattoo é um estúdio independente em Itatiba. Desde 2019, o trabalho é autoral: a ideia entra em conversa, vira desenho e só então vai para a pele.',
    'O espaço foi pensado para a sessão. Luz baixa, privacidade e tempo para ajustar o desenho antes da agulha. A agenda aceita poucas pessoas por mês para manter esse ritmo.',
  ],
  principles: [
    {
      title: 'Escuta antes do traço',
      text: 'O projeto começa pelo que a tatuagem precisa carregar. Referência ajuda. Significado também. Os dois entram no desenho.',
    },
    {
      title: 'Desenho sob medida',
      text: 'Não há catálogo para escolher e aplicar. O tema e o estilo se ajustam ao corpo, ao tamanho e à forma como a peça vai envelhecer.',
    },
    {
      title: 'Sessão com limite',
      text: 'A agenda é curta de propósito. Menos encaixes deixam tempo para preparação, pausa e o cuidado depois da agulha.',
    },
  ],
  styles: [
    {
      name: 'Realismo',
      text: 'Volume, pele e profundidade. O desenho busca parecer matéria, não contorno.',
    },
    {
      name: 'Retrato',
      text: 'Rosto e presença. Pede foto de referência boa e tempo de sessão à altura do detalhe.',
    },
    {
      name: 'Preto e cinza',
      text: 'Contraste e sombra, sem cor. Funciona bem em peças que precisam durar legíveis.',
    },
    {
      name: 'Colorido',
      text: 'Cor como parte da composição, não como preenchimento genérico por cima do traço.',
    },
    {
      name: 'Fine line',
      text: 'Linha fina e respiro. Melhor em ideias que cabem em poucos traços bem colocados.',
    },
    {
      name: 'Floral',
      text: 'Flor e folha desenhadas para o corpo, com peso e direção, não como carimbo repetido.',
    },
  ],
  artist: {
    name: 'O desenho nasce no estúdio.',
    role: 'Projeto autoral',
    styles: 'Realismo, retrato, preto e cinza e colorido',
    bio: 'Cada projeto da Hasura Tattoo é conduzido aqui. O foco é a arte exclusiva, com peso no realismo e no desenho feito para a pessoa, não para uma tendência.',
  },
  steps: [
    {
      title: 'Você conta a ideia',
      text: 'Tema, estilo, lugar no corpo e tamanho aproximado. Uma referência visual ajuda, mas não precisa estar pronta.',
    },
    {
      title: 'O estúdio responde o encaixe',
      text: 'Nem toda ideia cabe na agenda do mês. A resposta diz se o projeto segue, o que falta e uma faixa de caminho.',
    },
    {
      title: 'Desenho e orçamento',
      text: 'O valor depende de tamanho, detalhe e horas. Ele sai depois da direção do desenho, não por uma tabela genérica.',
    },
    {
      title: 'Sessão marcada',
      text: 'Data, sinal e preparo são combinados na aprovação. No dia, o desenho ainda pode ser ajustado na pele.',
    },
  ],
  intents: ['Quero um orçamento', 'Quero agendar uma sessão'],
  styleOptions: [
    'Realismo',
    'Retrato',
    'Preto e cinza',
    'Colorido',
    'Fine line',
    'Floral',
    'Quero orientação do estúdio',
  ],
  placements: [
    'Braço',
    'Antebraço',
    'Punho',
    'Ombro',
    'Costas',
    'Peito',
    'Costela',
    'Perna',
    'Panturrilha',
    'Tornozelo',
    'Outro lugar',
  ],
  sizes: [
    'Até 8 cm',
    '8 a 15 cm',
    '15 a 25 cm',
    'Acima de 25 cm',
    'Ainda não sei',
  ],
  aftercare: [
    {
      when: 'Nas primeiras horas',
      text: 'Deixe o curativo pelo tempo indicado na sessão. Lave as mãos antes de tocar na pele. Na primeira lavagem, use sabonete neutro, água morna e seque com papel toalha, sem esfregar.',
    },
    {
      when: 'Nos primeiros dias',
      text: 'Aplique só o produto recomendado pelo artista, em camada fina. A peça pode inchar, esquentar e soltar uma película. Isso faz parte. Não arranque a casquinha.',
    },
    {
      when: 'Enquanto cicatriza',
      text: 'Evite sol direto, piscina, mar, academia suada e roupa que aperte o local. A cicatrização comum leva algumas semanas. A cor assenta ao longo dos meses.',
    },
  ],
  avoid: [
    'Coçar, esfregar ou “ajudar” a pele a soltar',
    'Álcool, pomada por conta própria ou produto não indicado',
    'Sol sem proteção enquanto a pele ainda está sensível',
    'Mergulho em piscina, mar ou banheira na primeira fase',
  ],
  reviews: [
    {
      name: 'Helena Duarte',
      text: 'Do preparo ao cuidado depois da tatuagem, o processo foi atencioso. O ambiente passa segurança.',
    },
    {
      name: 'Caio Mendes',
      text: 'Atendimento e ambiente no mesmo nível do trabalho. A sessão superou o que eu esperava.',
    },
    {
      name: 'Lívia Prado',
      text: 'O pedido foi levado a sério e o resultado ficou à altura. Volto a fazer no estúdio.',
    },
  ],
  faq: [
    {
      q: 'Preciso chegar com o desenho pronto?',
      a: 'Não. Uma ideia, um lugar no corpo e, se tiver, fotos de referência bastam. O desenho é feito no estúdio.',
    },
    {
      q: 'Como o preço é definido?',
      a: 'Por tamanho, detalhe e tempo de sessão. Não há tabela fechada no site. O orçamento vem depois que a direção do projeto fica clara.',
    },
    {
      q: 'A sessão é marcada na hora do formulário?',
      a: 'Não. O formulário abre uma conversa no WhatsApp. Data e condições, inclusive sinal, são combinadas quando o projeto é aceito.',
    },
    {
      q: 'Atendem menores de idade?',
      a: 'Não. O atendimento é para pessoas a partir de 18 anos, com documento.',
    },
    {
      q: 'E se a pele reagir fora do esperado?',
      a: 'Fale com o estúdio antes de passar qualquer produto novo. Vermelhidão leve é comum. Febre, pus ou dor que aumenta pedem contato rápido e, se preciso, um médico.',
    },
  ],
}
