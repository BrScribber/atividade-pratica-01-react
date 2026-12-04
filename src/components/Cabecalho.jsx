function Cabecalho() {
  const titulo = "Minha Apresentação Web";
  const disciplina = "Desenvolvimento Web • React JS";

  return (
    <header>
      <nav className="navbar navbar-dark bg-dark shadow-sm mb-4">
        <div className="container d-flex justify-content-between align-items-center py-2">
          <div>
            <span className="navbar-brand mb-0 h1">{titulo}</span>
            <p className="text-light small mb-0">{disciplina}</p>
          </div>
          <span className="badge bg-primary">Atividade Prática 01</span>
        </div>
      </nav>
    </header>
  );
}

export default Cabecalho;