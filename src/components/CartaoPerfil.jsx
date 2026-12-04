function CartaoPerfil() {
  const nome = "André Barbosa de Oliveira";
  const curso = "Curso Técnico em Informática — CTBJ/UFPI";
  const objetivo =
    "Aprender desenvolvimento front-end moderno com componentes reutilizáveis.";
  const tecnologias = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React JS",
    "Bootstrap",
    "Git e GitHub",
  ];

  return (
    <section className="container mb-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white fw-bold">
              Perfil do Estudante
            </div>

            <div className="card-body">
              <h2 className="card-title h4">{nome}</h2>
              <p className="card-text">
                <strong>Formação:</strong> {curso}
              </p>

              <div className="alert alert-info" role="alert">
                <strong>Objetivo:</strong> {objetivo}
              </div>

              <h3 className="h6 mt-3">Tecnologias estudadas:</h3>
              <ul className="list-group mb-3">
                {tecnologias.map((item) => (
                  <li key={item} className="list-group-item">
                    <span className="badge bg-secondary me-2">Bloco 1</span>
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="https://github.com/BrScribber"
                target="_blank"
                rel="noreferrer"
                className="btn btn-success"
              >
                Ver Perfil no GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CartaoPerfil;