function Rodape() {
  const ano = 2026;
  const instituicao = "Colégio Técnico de Bom Jesus (CTBJ / UFPI)";

  return (
    <footer className="bg-light border-top py-4 mt-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-8">
            <div className="alert alert-secondary mb-2 mb-md-0 py-2" role="alert">
              Desenvolvido na disciplina de Desenvolvimento Web • {instituicao} ({ano})
            </div>
          </div>
          <div className="col-md-4 text-md-end">
            <a href="#top" className="btn btn-outline-primary btn-sm">
              Voltar ao topo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Rodape;