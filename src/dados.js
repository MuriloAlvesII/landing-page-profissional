// Todo o conteúdo da página fica aqui.
// Itens marcados com "REVISAR" precisam ser conferidos/trocados antes de publicar.

export const pessoa = {
  nome: "Murilo Alves",
  titulo: "Estudante de Informática no IFRN",
  frase:
    "Crio sites e interfaces com React e aplicações em Python.",
  foto: "/foto.jpg",
  fotoAlt:
    "Homem de costas, de camisa branca e suspensório, entrando por uma porta antiga em um ambiente escuro",
  cidade: "Água Nova, RN",
  descricaoSite:
    "Murilo Alves, estudante de Informática no IFRN, cria sites e interfaces com React e aplicações em Python.",
};

export const menu = [
  { id: 1, texto: "Início", href: "#inicio" },
  { id: 2, texto: "Sobre", href: "#sobre" },
  { id: 3, texto: "Serviços", href: "#servicos" },
  { id: 4, texto: "Habilidades", href: "#habilidades" },
  { id: 5, texto: "Projetos", href: "#projetos" },
  { id: 6, texto: "Trajetória", href: "#trajetoria" },
  { id: 7, texto: "Contato", href: "#contato" },
];

export const sobre = {
  paragrafos: [
    "Sou Murilo Alves, de Água Nova, no Rio Grande do Norte. Estou no terceiro ano do curso Técnico Integrado em Informática do IFRN, campus Pau dos Ferros, onde entrei em 2024.",
    "Gosto de criar sites e interfaces com React e de desenvolver aplicações em Python. Também trabalho com JavaScript, HTML, CSS, APIs com FastAPI e bancos de dados como SQLite e PostgreSQL.",
    "Meu objetivo é aprimorar minhas habilidades e, depois do curso, seguir para a faculdade. Fora do código, gosto muito de Dragon Ball e estudo sobre criação de jogos.",
  ],
};

export const servicos = [
  {
    id: 1,
    nome: "Criação de sites",
    descricao: "Páginas e interfaces responsivas feitas com React, HTML e CSS.",
  },
  {
    id: 2,
    nome: "Criação de APIs",
    descricao: "APIs com Python e FastAPI, ligadas a bancos de dados como SQLite e PostgreSQL.",
  },
  {
    id: 3,
    nome: "Aplicações em Python",
    descricao: "Programas e automações em Python para resolver tarefas do dia a dia.",
  },
  {
    id: 4,
    nome: "Montagem de computadores",
    descricao: "Montagem e manutenção de PCs, da escolha das peças à instalação.",
  },
];

export const habilidades = [
  {
    id: 1,
    grupo: "Desenvolvimento",
    itens: ["HTML", "CSS", "JavaScript", "React", "Python", "FastAPI", "APIs", "SQLite", "PostgreSQL", "Git"],
  },
  {
    id: 2,
    grupo: "Infraestrutura",
    itens: ["Montagem e manutenção de PCs"],
  },
  {
    id: 3,
    grupo: "Ferramentas",
    itens: ["VS Code", "GitHub", "Figma"],
  },
  {
    id: 4,
    grupo: "Comportamentais",
    itens: ["Trabalho em equipe", "Organização", "Documentação", "Formulação e definição de objetivos"],
  },
];

export const projetos = [
  {
    id: 1,
    nome: "Jogo da Adivinhação",
    descricao:
      "Jogo em que a pessoa tenta adivinhar um número secreto, com campo de digitação e dicas a cada tentativa. Feito em dupla com Pedro Emanuel.",
    imagem: "/projetos/jogo-adivinhacao.svg",
    imagemAlt:
      "Ilustração de um jogo de adivinhação com um campo para digitar um número e um ponto de interrogação",
    tecnologias: ["React", "Vite", "JavaScript", "CSS"],
    github: "https://github.com/MuriloAlvesII/Guessing-Num", // REVISAR: confirme o link do repositório
    online: "",
  },
  {
    id: 2,
    nome: "Exercício de Formulário em React",
    descricao:
      "Exercício da disciplina de Programação para Internet com um formulário feito em React, usando componentes e estado.",
    imagem: "/projetos/formulario-react.svg",
    imagemAlt:
      "Ilustração de um formulário com campos de texto e um botão de enviar",
    tecnologias: ["React", "JavaScript", "CSS"],
    github: "https://github.com/MuriloAlvesII/Exercicio-Formulario-React",
    online: "",
  },
  {
    id: 3,
    nome: "Landing Page Profissional",
    descricao:
      "Esta página: meu portfólio de técnico em informática, feito com componentes React e todo o conteúdo em um arquivo de dados.",
    imagem: "/projetos/landing-page.svg",
    imagemAlt:
      "Ilustração de uma página web com cabeçalho, menu, bloco de apresentação e cartões",
    tecnologias: ["React", "Vite", "CSS", "Vercel"],
    github: "https://github.com/MuriloAlvesII/landing-page-profissional",
    online: "", // REVISAR: coloque aqui o endereço da Vercel depois do deploy
  },
];

export const trajetoria = [
  {
    id: 1,
    ano: "2024",
    titulo: "Entrada no IFRN",
    descricao:
      "Comecei o curso Técnico Integrado em Informática no campus Pau dos Ferros.",
  },
  {
    id: 2,
    ano: "Ao longo do curso",
    titulo: "Primeiros projetos",
    descricao:
      "Primeiros contatos com programação, HTML, CSS, JavaScript e Python.", // REVISAR: confirme/ajuste
  },
  {
    id: 3,
    ano: "2026",
    titulo: "React e projetos em equipe",
    descricao:
      "Terceiro ano: projetos com React, como o Jogo da Adivinhação, e esta landing page.",
  },
  {
    id: 4,
    ano: "2026",
    titulo: "Projeto Integrador",
    descricao:
      "Em andamento: aplicando os conhecimentos do curso em um projeto completo.",
  },
  {
    id: 5,
    ano: "Próximos passos",
    titulo: "Faculdade",
    descricao:
      "Aprimorar minhas habilidades, concluir o curso e seguir para a faculdade, continuando a estudar criação de jogos.",
  },
];

export const contatos = [
  {
    id: 1,
    nome: "E-mail",
    texto: "murilo.l@escolar.ifrn.edu.br",
    href: "mailto:murilo.l@escolar.ifrn.edu.br",
  },
  {
    id: 2,
    nome: "LinkedIn",
    texto: "linkedin.com/in/murilo-alves-3833b3453",
    href: "https://www.linkedin.com/in/murilo-alves-3833b3453/",
  },
  {
    id: 3,
    nome: "GitHub",
    texto: "github.com/MuriloAlvesII",
    href: "https://github.com/MuriloAlvesII",
  },
];

export const ano = 2026;
