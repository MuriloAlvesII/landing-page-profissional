import { servicos } from "../dados";

function Servicos() {
  return (
    <section id="servicos" className="secao secao-alt">
      <div className="container">
        <h2>Serviços</h2>
        <div className="grade">
          {servicos.map((servico) => (
            <article key={servico.id} className="cartao">
              <h3>{servico.nome}</h3>
              <p>{servico.descricao}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Servicos;
