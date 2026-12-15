cd ~/Projetos/atividade-pratica-01-react
mkdir -p src/data

cat << 'EOF' > src/data/dadosPerfil.js
export const dadosCabecalho = {
  titulo: "André Barbosa • Portfólio & Estudos",
  subtitulo: "Técnico em Informática (CTBJ / UFPI) • Desenvolvimento Web",
  badge: "v1.0 • React"
};

export const dadosPerfil = {
  nome: "André Barbosa de Oliveira",
  formacao: "Técnico em Informática — Colégio Técnico de Bom Jesus (CTBJ / UFPI)",
  objetivo:
    "Desenvolver aplicações web modernas com React, consolidar fundamentos de Engenharia de Software e conquistar aprovação no Enem / Vestibulares.",
  githubUrl: "https://github.com/BrScribber",
  tecnologias: [
    { nome: "HTML5 & CSS3", nivel: "Base" },
    { nome: "JavaScript (ES6+)", nivel: "Em evolução" },
    { nome: "React JS & Vite", nivel: "Em evolução" },
    { nome: "Bootstrap 5", nivel: "Base" },
    { nome: "Git, GitHub & Linux", nivel: "Uso diário" }
  ]
};

export const listaProjetos = [
  {
    id: 1,
    titulo: "Projeto Integrador II",
    descricao: "Sistema web desenvolvido no CTBJ/UFPI com documentação completa de requisitos, arquitetura e testes.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "Documentação"],
    repoUrl: "https://github.com/BrScribber/projeto_integrador_ii"
  },
  {
    id: 2,
    titulo: "Portfólio & Painel de Estudos",
    descricao: "Aplicação React componentizada para portfólio técnico e rastreamento diário de metas de estudo.",
    tecnologias: ["React 19", "Vite", "Bootstrap"],
    repoUrl: "https://github.com/BrScribber/atividade-pratica-01-react"
  },
  {
    id: 3,
    titulo: "Laboratório Desenvolvimento Web",
    descricao: "Exercícios práticos de manipulação de DOM, estilização e estruturação semântica.",
    tecnologias: ["HTML5", "CSS3", "JavaScript"],
    repoUrl: "https://github.com/BrScribber/desenvolvimento-web"
  }
];

export const listaCertificados = [
  {
    id: 1,
    curso: "Curso Técnico em Informática",
    instituicao: "Colégio Técnico de Bom Jesus (CTBJ / UFPI)",
    status: "Concluído (aguardando emissão do diploma)",
    cargaHoraria: "Formação Técnica"
  },
  {
    id: 2,
    curso: "Trilha de Lógica e Desenvolvimento Web",
    instituicao: "Fundação Bradesco — Escola Virtual",
    status: "Em andamento",
    cargaHoraria: "Formação Complementar"
  }
];
EOF
