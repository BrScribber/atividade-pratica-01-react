# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


atividade-pratica-01-react/
├── public/
├── src/
│   ├── components/
│   │   ├── Cabecalho.jsx          # Barra superior com navegação entre abas (Portfólio | Painel | Certificados)
│   │   ├── CartaoPerfil.jsx       # Apresentação, links (GitHub, Lattes) e stack tecnológica (recebida via Props)
│   │   ├── ListaProjetos.jsx      # Cards dos seus projetos (Projeto Integrador II, Portfolio, etc.)
│   │   ├── ListaCertificados.jsx  # Registro dos certificados (Fundação Bradesco, CTBJ/UFPI)
│   │   ├── PainelEstudos.jsx      # Rastreador interativo de metas e questões (Enem + T.I.)
│   │   └── Rodape.jsx             # Rodapé institucional reutilizável
│   ├── data/
│   │   └── dadosPerfil.js         # Arquivo central com seus dados, projetos e certificados (Clean Code)
│   ├── css/
│   │   └── bootstrap.min.css      # Estilização já configurada no projeto
│   ├── App.jsx                    # Componente raiz que gerencia as abas e integra o layout
│   └── main.jsx                   # Ponto de entrada da aplicação React
├── .gitignore                     # Garante que node_modules e arquivos locais sensíveis não subam ao Git
└── package.json
