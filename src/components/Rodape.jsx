function Rodape() {
  const ano = 2026;

  return (
    <footer className="bg-light text-center p-3 mt-4 border-top">
      <div className="container">
        <p className="mb-0">
          Desenvolvido na disciplina de Desenvolvimento Web • {ano}
        </p>
      </div>
    </footer>
  );
}

export default Rodape;