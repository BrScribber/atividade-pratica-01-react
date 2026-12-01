function Cabecalho() {
  const titulo = "Minha Apresentação Web";
  const subtitulo = "Atividade Prática 01 — React JS";

  return (
    <header className="bg-dark text-white p-4 mb-4">
      <div className="container">
        <h1 className="h3 mb-1">{titulo}</h1>
        <p className="mb-0">{subtitulo}</p>
      </div>
    </header>
  );
}

export default Cabecalho;