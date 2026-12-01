function CardProjeto({ projeto }) {
  return (
    <article className="cartao projeto">
      <div className="projeto-corpo">
        <h3>{projeto.nome}</h3>
        <p>{projeto.descricao}</p>
        <ul className="etiquetas">
          {projeto.tecnologias.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>
        <div className="botoes">
          <a
            className="botao botao-pequeno"
            href={projeto.github}
            target="_blank"
            rel="noreferrer"
          >
            Código no GitHub
          </a>
          {projeto.online && (
            <a
              className="botao botao-pequeno botao-contorno"
              href={projeto.online}
              target="_blank"
              rel="noreferrer"
            >
              Versão online
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default CardProjeto;
